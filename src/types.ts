export type DiscKey = 'D' | 'I' | 'S' | 'C';

export type SpinCode = 'S' | 'P' | 'I' | 'N';

export type IntensityLevel = 'Baixa' | 'Média' | 'Alta';

export type AudienceMode = 'parents' | 'self';

export const ALL_AUDIENCE_MODES: AudienceMode[] = ['parents', 'self'];

export type NeuroLens = 'geral' | 'tea' | 'tdah' | 'audhd';

export type AppModuleKey = 'explorer' | 'matrix' | 'diagnostic' | 'playbook';

export type AppView = AppModuleKey | 'admin';

export const ALL_APP_MODULES: AppModuleKey[] = [
  'explorer',
  'matrix',
  'diagnostic',
  'playbook',
];

export interface BrandSettings {
  brandName: string;
  logoDataUrl: string | null;
}

export const DEFAULT_BRAND_SETTINGS: BrandSettings = {
  brandName: 'Bússola Atípica',
  logoDataUrl: null,
};

export const AUDIENCE_META: Record<
  AudienceMode,
  {
    key: AudienceMode;
    label: string;
    shortLabel: string;
    tagline: string;
    description: string;
  }
> = {
  parents: {
    key: 'parents',
    label: 'Pais e Cuidadores',
    shortLabel: 'Pais e Cuidadores',
    tagline: 'Para mães, pais, familiares e educadores',
    description:
      'Observe sinais no dia a dia, reduza atritos em transições e construa combinados claros que respeitam o perfil da criança, adolescente ou pessoa acompanhada.',
  },
  self: {
    key: 'self',
    label: 'Autoconhecimento Atípico',
    shortLabel: 'Autoconhecimento',
    tagline: 'Para jovens e adultos neurodivergentes',
    description:
      'Mapeie seu próprio ritmo de energia, reconheça gatilhos de sobrecarga antes do esgotamento e crie estratégias práticas de organização e comunicação.',
  },
};

export const NEURO_LENS_META: Record<
  NeuroLens,
  {
    key: NeuroLens;
    label: string;
    shortLabel: string;
    summary: string;
  }
> = {
  geral: {
    key: 'geral',
    label: 'Visão Geral',
    shortLabel: 'Geral',
    summary: 'Leitura comportamental ampla com foco em comunicação clara e regulação.',
  },
  tea: {
    key: 'tea',
    label: 'TEA (Autismo)',
    shortLabel: 'TEA',
    summary: 'Previsibilidade, comunicação direta/literal, aviso em transições e conforto sensorial.',
  },
  tdah: {
    key: 'tdah',
    label: 'TDAH',
    shortLabel: 'TDAH',
    summary: 'Micro-passos, redução de atrito para começar, suporte executivo e engajamento.',
  },
  audhd: {
    key: 'audhd',
    label: 'AuDHD (TEA + TDAH)',
    shortLabel: 'AuDHD',
    summary: 'Equilíbrio entre necessidade de rotina previsível e busca por novidade e estímulo.',
  },
};

export const APP_MODULES_META: Array<{
  key: AppModuleKey;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    key: 'explorer',
    label: 'Guia de Perfis',
    shortLabel: 'Guia de Perfis',
    description: 'Estudo do quadrante, lente TEA/TDAH/AuDHD, sobrecarga e etapas de condução.',
  },
  {
    key: 'matrix',
    label: 'Matriz Comparativa',
    shortLabel: 'Matriz',
    description: 'Comparação lado a lado da prioridade em cada etapa de acolhimento e combinado.',
  },
  {
    key: 'diagnostic',
    label: 'Leitura de Sinais',
    shortLabel: 'Leitura de Sinais',
    description: 'Questionário de 6 sinais cotidianos com leitura dos eixos comportamentais.',
  },
  {
    key: 'playbook',
    label: 'Roteiro',
    shortLabel: 'Roteiro',
    description: 'Plano de direcionamento, Dicas Inteligentes, regulação e exportação em PDF.',
  },
];

export type UserRole = 'admin' | 'user';

export type AuthorizationStatus = 'active' | 'revoked';

export type AccessRequestStatus = 'pending' | 'approved' | 'rejected';

export interface AuthorizedUserRecord {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  status: AuthorizationStatus;
  allowedModules: AppModuleKey[];
  allowedEnvironments: AudienceMode[];
  notes: string;
  addedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface AccessRequestRecord {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  message: string;
  status: AccessRequestStatus;
  reviewedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface SpinStageData {
  codigo: SpinCode;
  tituloCurto: string;
  etapa: string;
  intensidade: IntensityLevel;
  nivelNumerico: 1 | 2 | 3;
  objetivo: string;
  pergunta_exemplo: string;
  perguntas_extras: string[];
  evitar: string;
}

export interface SmartStageTip {
  tomDeVoz: string;
  aberturaSugerida: string;
  trocaDeLinguagem: {
    evitarFrase: string;
    usarFrase: string;
  };
  palavrasChave: string[];
  sinalDeAjuste: string;
}

export interface ContextualSmartTip extends SmartStageTip {
  alertaContexto: string | null;
}

export interface NeuroLensGuidance {
  focoPrincipal: string;
  estrategiasPraticas: string[];
  cuidadoEspecifico: string;
}

export interface OverloadRegulationData {
  sinaisDeAlerta: string[];
  comoRegularNaHora: string[];
  oQueEvitarNaCrise: string;
}

export interface DiscProfileData {
  key: DiscKey;
  letra: DiscKey;
  nomeCurto: string;
  nomeCompleto: string;
  nomeSpin: string;
  eixo: string;
  eixoCurto: string;
  ritmo_geral: string;
  resumo: string;
  motivadores: string[];
  estiloComunicacao: string;
  comoLidar: string;
  sinaisObservaveis: string[];
  sobrecarga: OverloadRegulationData;
  lentes: Record<NeuroLens, NeuroLensGuidance>;
  etapas: SpinStageData[];
  /** Accent styling classes (paired with explicit text labels for accessibility) */
  colors: {
    hexLight: string;
    hexDark: string;
    text: string;
    bgSoft: string;
    borderActive: string;
    barFill: string;
    ring: string;
  };
}

export interface DiagnosticOption {
  id: string;
  profile: DiscKey;
  label: string;
  detail: string;
  scores: Record<DiscKey, number>;
}

export interface DiagnosticQuestion {
  id: string;
  contexto: string;
  pergunta: string;
  opcoes: DiagnosticOption[];
}

export interface DiagnosticAnalysis {
  count: number;
  totalQuestions: number;
  isComplete: boolean;
  totals: Record<DiscKey, number>;
  percentages: Record<DiscKey, number>;
  primary: DiscKey | null;
  tiedProfiles: DiscKey[];
  isTie: boolean;
  secondaryProfiles: DiscKey[];
  isPureProfile: boolean;
  hasOppositeSignals: boolean;
  marker: { x: number; y: number } | null;
  axes: {
    ativoPct: number;
    reflexivoPct: number;
    tarefasPct: number;
    pessoasPct: number;
  };
}

export interface PlaybookQaEntry {
  id: string;
  question: string;
  answer: string;
}

export interface PlaybookStageNote {
  checked: boolean;
  selectedQuestions: string[];
  customQuestion: string;
  customEntries: PlaybookQaEntry[];
  notes: string;
}

export interface SavedPlaybook {
  id: string;
  clientName: string;
  company: string;
  profile: DiscKey;
  updatedAt: string;
  stages: Record<SpinCode, PlaybookStageNote>;
}
