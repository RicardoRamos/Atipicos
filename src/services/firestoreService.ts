import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../firebase';
import { DISC_ORDER, DISC_PROFILES } from '../data/discSpinData';
import {
  AccessRequestRecord,
  ALL_APP_MODULES,
  ALL_AUDIENCE_MODES,
  AppModuleKey,
  AudienceMode,
  AuthorizationStatus,
  AuthorizedUserRecord,
  DiscKey,
  PlaybookQaEntry,
  SavedPlaybook,
  SpinCode,
  UserRole,
} from '../types';
import { sanitizeDiagnosticAnswers } from '../utils/diagnostic';
import { handleFirestoreError, OperationType } from '../utils/firestoreErrors';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SPIN_CODES: SpinCode[] = ['S', 'P', 'I', 'N'];

const COL_AUTHORIZED_USERS = 'atipicos_authorizedUsers';
const COL_ACCESS_REQUESTS = 'atipicos_accessRequests';
const COL_USERS = 'atipicos_users';

export function parseAllowedModules(raw: unknown, role: UserRole): AppModuleKey[] {
  if (role === 'admin' || raw === undefined || raw === null) {
    return [...ALL_APP_MODULES];
  }
  if (!Array.isArray(raw)) {
    return [...ALL_APP_MODULES];
  }
  const set = new Set<AppModuleKey>();
  raw.forEach((item) => {
    if (typeof item === 'string' && ALL_APP_MODULES.includes(item as AppModuleKey)) {
      set.add(item as AppModuleKey);
    }
  });
  const ordered = ALL_APP_MODULES.filter((m) => set.has(m));
  return ordered.length > 0 ? ordered : [...ALL_APP_MODULES];
}

export function normalizeAllowedModulesForWrite(
  modules: AppModuleKey[] | undefined,
  role: UserRole,
): AppModuleKey[] {
  if (role === 'admin') {
    return [...ALL_APP_MODULES];
  }
  if (!Array.isArray(modules) || modules.length === 0) {
    return [...ALL_APP_MODULES];
  }
  const set = new Set<AppModuleKey>();
  modules.forEach((item) => {
    if (ALL_APP_MODULES.includes(item)) {
      set.add(item);
    }
  });
  const ordered = ALL_APP_MODULES.filter((m) => set.has(m));
  return ordered.length > 0 ? ordered : [...ALL_APP_MODULES];
}

const ENV_PREFIX_REGEX = /^\[ENV:([a-z,]+)\]\s*/i;

export function normalizeAllowedEnvironments(
  envs: AudienceMode[] | undefined,
  role: UserRole,
): AudienceMode[] {
  if (role === 'admin') {
    return [...ALL_AUDIENCE_MODES];
  }
  if (!Array.isArray(envs) || envs.length === 0) {
    return ['parents'];
  }
  const set = new Set<AudienceMode>();
  envs.forEach((item) => {
    if (ALL_AUDIENCE_MODES.includes(item)) {
      set.add(item);
    }
  });
  const ordered = ALL_AUDIENCE_MODES.filter((env) => set.has(env));
  return ordered.length > 0 ? ordered : ['parents'];
}

export function parseEnvironmentsAndNotes(
  rawNotes: unknown,
  rawEnvs: unknown,
  role: UserRole,
): { allowedEnvironments: AudienceMode[]; cleanNotes: string } {
  const noteStr = typeof rawNotes === 'string' ? rawNotes : '';
  const match = noteStr.match(ENV_PREFIX_REGEX);
  const cleanNotes = match ? noteStr.slice(match[0].length).trim() : noteStr.trim();

  if (role === 'admin') {
    return { allowedEnvironments: [...ALL_AUDIENCE_MODES], cleanNotes };
  }

  if (Array.isArray(rawEnvs)) {
    const valid = rawEnvs.filter(
      (v): v is AudienceMode =>
        typeof v === 'string' && ALL_AUDIENCE_MODES.includes(v as AudienceMode),
    );
    if (valid.length > 0) {
      return {
        allowedEnvironments: ALL_AUDIENCE_MODES.filter((env) => valid.includes(env)),
        cleanNotes,
      };
    }
  }

  if (match && match[1]) {
    const tokens = match[1].toLowerCase().split(',');
    const valid = ALL_AUDIENCE_MODES.filter((env) => tokens.includes(env));
    if (valid.length > 0) {
      return { allowedEnvironments: valid, cleanNotes };
    }
  }

  return { allowedEnvironments: ['parents'], cleanNotes };
}

export function encodeNotesWithEnvironments(
  cleanNotes: string,
  envs: AudienceMode[] | undefined,
  role: UserRole,
): string {
  const normalized = normalizeAllowedEnvironments(envs, role);
  const stripped = (cleanNotes ?? '').replace(ENV_PREFIX_REGEX, '').trim().slice(0, 275);
  const prefix = `[ENV:${normalized.join(',')}]`;
  return stripped ? `${prefix} ${stripped}`.slice(0, 300) : prefix;
}

export function parseRequestedEnvironmentsFromMessage(message: string): AudienceMode[] {
  const lower = (message ?? '').toLowerCase();
  if (lower.includes('[ambiente: ambos]')) {
    return ['parents', 'self'];
  }
  if (lower.includes('[ambiente: autoconhecimento')) {
    return ['self'];
  }
  if (lower.includes('[ambiente: pais')) {
    return ['parents'];
  }
  return ['parents'];
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase().slice(0, 128);
}

export function isValidEmailFormat(email: string): boolean {
  const clean = normalizeEmail(email);
  return clean.length >= 5 && clean.length <= 128 && EMAIL_REGEX.test(clean);
}

/**
 * Must stay 100% identical to emailToKey() in firestore.rules:
 * email.lower().replace('[^a-z0-9]', '_')
 */
export function emailToDocKey(email: string): string {
  return normalizeEmail(email).replace(/[^a-z0-9]/g, '_');
}

function toIsoString(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string' && value.trim().length > 0) {
    return value;
  }
  return new Date().toISOString();
}

function clampPlaybookStages(
  profile: DiscKey,
  stages: SavedPlaybook['stages'],
): SavedPlaybook['stages'] {
  const profileData = DISC_PROFILES[profile];
  const cleanStages = {} as SavedPlaybook['stages'];

  SPIN_CODES.forEach((code) => {
    const raw = stages[code];
    const fallbackQ =
      profileData.etapas.find((e) => e.codigo === code)?.pergunta_exemplo ?? '';
    const selectedQuestions = Array.isArray(raw?.selectedQuestions)
      ? raw.selectedQuestions
          .filter((q): q is string => typeof q === 'string' && q.trim().length > 0)
          .slice(0, 20)
          .map((q) => q.slice(0, 500))
      : fallbackQ
        ? [fallbackQ]
        : [];

    const customEntries: PlaybookQaEntry[] = Array.isArray(raw?.customEntries)
      ? raw.customEntries
          .filter((entry) => entry && (entry.question?.trim() || entry.answer?.trim()))
          .slice(0, 30)
          .map((entry, idx) => ({
            id: (entry.id || `qa-${code}-${idx}`).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || `qa-${idx}`,
            question: (entry.question ?? '').slice(0, 500),
            answer: (entry.answer ?? '').slice(0, 1500),
          }))
      : [];

    cleanStages[code] = {
      checked: Boolean(raw?.checked),
      selectedQuestions,
      customQuestion: (raw?.customQuestion ?? '').slice(0, 500),
      customEntries,
      notes: (raw?.notes ?? '').slice(0, 4000),
    };
  });

  return cleanStages;
}

// =========================================================
// Authorization Watchers & Access Requests
// =========================================================

export function subscribeToOwnAuthorization(
  email: string,
  onChange: (record: AuthorizedUserRecord | null) => void,
  onError?: (err: Error) => void,
): () => void {
  const emailKey = emailToDocKey(email);
  const path = `${COL_AUTHORIZED_USERS}/${emailKey}`;
  const ref = doc(db, COL_AUTHORIZED_USERS, emailKey);

  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        onChange(null);
        return;
      }
      const data = snap.data();
      const role: UserRole = data.role === 'admin' ? 'admin' : 'user';
      const { allowedEnvironments, cleanNotes } = parseEnvironmentsAndNotes(
        data.notes,
        data.allowedEnvironments,
        role,
      );
      onChange({
        id: snap.id,
        email: String(data.email ?? ''),
        displayName: String(data.displayName ?? ''),
        role,
        status: data.status === 'active' ? 'active' : 'revoked',
        allowedModules: parseAllowedModules(data.allowedModules, role),
        allowedEnvironments,
        notes: cleanNotes,
        addedBy: String(data.addedBy ?? ''),
        createdAt: toIsoString(data.createdAt),
        updatedAt: toIsoString(data.updatedAt),
      });
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    },
  );
}

export async function fetchOwnAccessRequest(
  email: string,
): Promise<AccessRequestRecord | null> {
  const emailKey = emailToDocKey(email);
  const path = `${COL_ACCESS_REQUESTS}/${emailKey}`;
  try {
    const snap = await getDoc(doc(db, COL_ACCESS_REQUESTS, emailKey));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      id: snap.id,
      uid: String(data.uid ?? ''),
      email: String(data.email ?? ''),
      displayName: String(data.displayName ?? ''),
      message: String(data.message ?? ''),
      status:
        data.status === 'approved' || data.status === 'rejected'
          ? data.status
          : 'pending',
      reviewedBy: String(data.reviewedBy ?? ''),
      createdAt: toIsoString(data.createdAt),
      updatedAt: toIsoString(data.updatedAt),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function submitOwnAccessRequest(params: {
  uid: string;
  email: string;
  displayName: string;
  message: string;
  existingStatus?: AccessRequestRecord['status'] | null;
}): Promise<AccessRequestRecord> {
  const cleanEmail = normalizeEmail(params.email);
  const emailKey = emailToDocKey(cleanEmail);
  const path = `${COL_ACCESS_REQUESTS}/${emailKey}`;
  const ref = doc(db, COL_ACCESS_REQUESTS, emailKey);
  const cleanName = params.displayName.trim().slice(0, 120);
  const cleanMessage = params.message.trim().slice(0, 300);

  try {
    if (params.existingStatus === 'pending') {
      await updateDoc(ref, {
        displayName: cleanName,
        message: cleanMessage,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        uid: params.uid,
        email: cleanEmail,
        displayName: cleanName,
        message: cleanMessage,
        status: 'pending',
        reviewedBy: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    const saved = await fetchOwnAccessRequest(cleanEmail);
    return (
      saved ?? {
        id: emailKey,
        uid: params.uid,
        email: cleanEmail,
        displayName: cleanName,
        message: cleanMessage,
        status: 'pending',
        reviewedBy: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    );
  } catch (error) {
    handleFirestoreError(
      error,
      params.existingStatus === 'pending' ? OperationType.UPDATE : OperationType.CREATE,
      path,
    );
  }
}

// =========================================================
// Admin Management (Authorized Users & Access Requests)
// =========================================================

export async function listAuthorizedUsers(): Promise<AuthorizedUserRecord[]> {
  const path = COL_AUTHORIZED_USERS;
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) => {
        const data = docSnap.data();
        const role: UserRole = data.role === 'admin' ? 'admin' : 'user';
        const { allowedEnvironments, cleanNotes } = parseEnvironmentsAndNotes(
          data.notes,
          data.allowedEnvironments,
          role,
        );
        return {
          id: docSnap.id,
          email: String(data.email ?? ''),
          displayName: String(data.displayName ?? ''),
          role,
          status: (data.status === 'active' ? 'active' : 'revoked') as AuthorizationStatus,
          allowedModules: parseAllowedModules(data.allowedModules, role),
          allowedEnvironments,
          notes: cleanNotes,
          addedBy: String(data.addedBy ?? ''),
          createdAt: toIsoString(data.createdAt),
          updatedAt: toIsoString(data.updatedAt),
        };
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addAuthorizedUser(params: {
  email: string;
  displayName: string;
  role: UserRole;
  allowedModules?: AppModuleKey[];
  allowedEnvironments?: AudienceMode[];
  notes: string;
  adminEmail: string;
}): Promise<AuthorizedUserRecord> {
  const cleanEmail = normalizeEmail(params.email);
  const emailKey = emailToDocKey(cleanEmail);
  const path = `${COL_AUTHORIZED_USERS}/${emailKey}`;
  const ref = doc(db, COL_AUTHORIZED_USERS, emailKey);
  const cleanModules = normalizeAllowedModulesForWrite(
    params.allowedModules,
    params.role,
  );
  const cleanEnvironments = normalizeAllowedEnvironments(
    params.allowedEnvironments,
    params.role,
  );
  const cleanHumanNotes = params.notes.replace(ENV_PREFIX_REGEX, '').trim().slice(0, 275);
  const encodedNotes = encodeNotesWithEnvironments(
    cleanHumanNotes,
    cleanEnvironments,
    params.role,
  );

  try {
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        displayName: params.displayName.trim().slice(0, 120),
        role: params.role,
        status: 'active',
        allowedModules: cleanModules,
        notes: encodedNotes,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        email: cleanEmail,
        displayName: params.displayName.trim().slice(0, 120),
        role: params.role,
        status: 'active',
        allowedModules: cleanModules,
        notes: encodedNotes,
        addedBy: normalizeEmail(params.adminEmail),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    const now = new Date().toISOString();
    return {
      id: emailKey,
      email: cleanEmail,
      displayName: params.displayName.trim().slice(0, 120),
      role: params.role,
      status: 'active',
      allowedModules: cleanModules,
      allowedEnvironments: cleanEnvironments,
      notes: cleanHumanNotes,
      addedBy: normalizeEmail(params.adminEmail),
      createdAt: existing.exists() ? toIsoString(existing.data().createdAt) : now,
      updatedAt: now,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateAuthorizedUser(
  emailKey: string,
  patch: {
    displayName?: string;
    role?: UserRole;
    status?: AuthorizationStatus;
    allowedModules?: AppModuleKey[];
    allowedEnvironments?: AudienceMode[];
    notes?: string;
    currentNotes?: string;
    currentEnvironments?: AudienceMode[];
  },
): Promise<void> {
  const path = `${COL_AUTHORIZED_USERS}/${emailKey}`;
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };
  if (patch.displayName !== undefined) {
    payload.displayName = patch.displayName.trim().slice(0, 120);
  }
  if (patch.role !== undefined) {
    payload.role = patch.role;
    if (patch.role === 'admin') {
      payload.allowedModules = [...ALL_APP_MODULES];
    }
  }
  if (patch.status !== undefined) {
    payload.status = patch.status;
  }
  if (patch.allowedModules !== undefined && patch.role !== 'admin') {
    payload.allowedModules = normalizeAllowedModulesForWrite(
      patch.allowedModules,
      patch.role ?? 'user',
    );
  }
  if (patch.allowedEnvironments !== undefined || patch.notes !== undefined) {
    const effectiveRole: UserRole = patch.role ?? 'user';
    const effectiveEnvs =
      patch.allowedEnvironments ?? patch.currentEnvironments ?? ['parents'];
    const effectiveNotes = patch.notes ?? patch.currentNotes ?? '';
    payload.notes = encodeNotesWithEnvironments(
      effectiveNotes,
      effectiveEnvs,
      effectiveRole,
    );
  }

  try {
    await updateDoc(doc(db, COL_AUTHORIZED_USERS, emailKey), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteAuthorizedUser(emailKey: string): Promise<void> {
  const path = `${COL_AUTHORIZED_USERS}/${emailKey}`;
  try {
    await deleteDoc(doc(db, COL_AUTHORIZED_USERS, emailKey));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function listAccessRequests(): Promise<AccessRequestRecord[]> {
  const path = COL_ACCESS_REQUESTS;
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          uid: String(data.uid ?? ''),
          email: String(data.email ?? ''),
          displayName: String(data.displayName ?? ''),
          message: String(data.message ?? ''),
          status: (
            data.status === 'approved' || data.status === 'rejected'
              ? data.status
              : 'pending'
          ) as AccessRequestRecord['status'],
          reviewedBy: String(data.reviewedBy ?? ''),
          createdAt: toIsoString(data.createdAt),
          updatedAt: toIsoString(data.updatedAt),
        };
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function approveAccessRequestAtomic(params: {
  request: AccessRequestRecord;
  role: UserRole;
  allowedModules?: AppModuleKey[];
  allowedEnvironments?: AudienceMode[];
  adminEmail: string;
}): Promise<void> {
  const cleanEmail = normalizeEmail(params.request.email);
  const emailKey = emailToDocKey(cleanEmail);
  const authRef = doc(db, COL_AUTHORIZED_USERS, emailKey);
  const reqRef = doc(db, COL_ACCESS_REQUESTS, params.request.id);
  const cleanAdmin = normalizeEmail(params.adminEmail);
  const cleanModules = normalizeAllowedModulesForWrite(
    params.allowedModules,
    params.role,
  );
  const cleanEnvironments = normalizeAllowedEnvironments(
    params.allowedEnvironments,
    params.role,
  );

  try {
    const existingAuth = await getDoc(authRef);
    const batch = writeBatch(db);

    if (existingAuth.exists()) {
      const existingParsed = parseEnvironmentsAndNotes(
        existingAuth.data().notes,
        existingAuth.data().allowedEnvironments,
        params.role,
      );
      batch.update(authRef, {
        displayName: params.request.displayName.trim().slice(0, 120),
        role: params.role,
        status: 'active',
        allowedModules: cleanModules,
        notes: encodeNotesWithEnvironments(
          existingParsed.cleanNotes || params.request.message || 'Aprovado via solicitação de acesso',
          cleanEnvironments,
          params.role,
        ),
        updatedAt: serverTimestamp(),
      });
    } else {
      const rawNote = params.request.message
        ? `Aprovado via solicitação: ${params.request.message}`
        : 'Aprovado via solicitação de acesso';
      batch.set(authRef, {
        email: cleanEmail,
        displayName: params.request.displayName.trim().slice(0, 120),
        role: params.role,
        status: 'active',
        allowedModules: cleanModules,
        notes: encodeNotesWithEnvironments(rawNote, cleanEnvironments, params.role),
        addedBy: cleanAdmin,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    batch.update(reqRef, {
      status: 'approved',
      reviewedBy: cleanAdmin,
      updatedAt: serverTimestamp(),
    });

    await batch.commit();
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.WRITE,
      `${COL_ACCESS_REQUESTS}/${params.request.id}`,
    );
  }
}

export async function rejectAccessRequest(
  requestId: string,
  adminEmail: string,
): Promise<void> {
  const path = `${COL_ACCESS_REQUESTS}/${requestId}`;
  try {
    await updateDoc(doc(db, COL_ACCESS_REQUESTS, requestId), {
      status: 'rejected',
      reviewedBy: normalizeEmail(adminEmail),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteAccessRequest(requestId: string): Promise<void> {
  const path = `${COL_ACCESS_REQUESTS}/${requestId}`;
  try {
    await deleteDoc(doc(db, COL_ACCESS_REQUESTS, requestId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// =========================================================
// User Playbooks (Cloud Sync)
// =========================================================

export async function listUserPlaybooks(uid: string): Promise<SavedPlaybook[]> {
  const path = `${COL_USERS}/${uid}/playbooks`;
  try {
    const q = query(
      collection(db, COL_USERS, uid, 'playbooks'),
      where('ownerId', '==', uid),
      limit(50),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) => {
        const data = docSnap.data();
        const profile: DiscKey = DISC_ORDER.includes(data.profile as DiscKey)
          ? (data.profile as DiscKey)
          : 'D';
        const stages = clampPlaybookStages(
          profile,
          (data.stages ?? {}) as SavedPlaybook['stages'],
        );
        return {
          id: docSnap.id,
          clientName: String(data.clientName ?? ''),
          company: String(data.company ?? ''),
          profile,
          updatedAt: toIsoString(data.updatedAt),
          stages,
        };
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createUserPlaybook(
  uid: string,
  playbook: SavedPlaybook,
): Promise<void> {
  const safeId = playbook.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  const path = `${COL_USERS}/${uid}/playbooks/${safeId}`;
  try {
    await setDoc(doc(db, COL_USERS, uid, 'playbooks', safeId), {
      ownerId: uid,
      clientName: playbook.clientName.slice(0, 160),
      company: playbook.company.slice(0, 160),
      profile: playbook.profile,
      stages: clampPlaybookStages(playbook.profile, playbook.stages),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateUserPlaybook(
  uid: string,
  playbook: SavedPlaybook,
): Promise<void> {
  const safeId = playbook.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  const path = `${COL_USERS}/${uid}/playbooks/${safeId}`;
  try {
    await updateDoc(doc(db, COL_USERS, uid, 'playbooks', safeId), {
      clientName: playbook.clientName.slice(0, 160),
      company: playbook.company.slice(0, 160),
      profile: playbook.profile,
      stages: clampPlaybookStages(playbook.profile, playbook.stages),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteUserPlaybook(
  uid: string,
  playbookId: string,
): Promise<void> {
  const safeId = playbookId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  const path = `${COL_USERS}/${uid}/playbooks/${safeId}`;
  try {
    await deleteDoc(doc(db, COL_USERS, uid, 'playbooks', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// =========================================================
// User Diagnostic State (Cloud Sync)
// =========================================================

export async function fetchUserDiagnostic(uid: string): Promise<{
  answers: Record<string, string>;
  preferredTieProfile: DiscKey | null;
} | null> {
  const path = `${COL_USERS}/${uid}/diagnostics/current`;
  try {
    const snap = await getDoc(doc(db, COL_USERS, uid, 'diagnostics', 'current'));
    if (!snap.exists()) return null;
    const data = snap.data();
    const answers = sanitizeDiagnosticAnswers(data.answers);
    const pref =
      typeof data.preferredTieProfile === 'string' &&
      DISC_ORDER.includes(data.preferredTieProfile as DiscKey)
        ? (data.preferredTieProfile as DiscKey)
        : null;
    return { answers, preferredTieProfile: pref };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveUserDiagnostic(
  uid: string,
  state: {
    answers: Record<string, string>;
    preferredTieProfile: DiscKey | null;
  },
): Promise<void> {
  const path = `${COL_USERS}/${uid}/diagnostics/current`;
  const cleanAnswers = sanitizeDiagnosticAnswers(state.answers);
  try {
    await setDoc(doc(db, COL_USERS, uid, 'diagnostics', 'current'), {
      ownerId: uid,
      answers: cleanAnswers,
      preferredTieProfile: state.preferredTieProfile ?? '',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
