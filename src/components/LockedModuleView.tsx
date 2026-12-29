import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  LogIn,
  Send,
  XCircle,
} from 'lucide-react';
import {
  AccessRequestRecord,
  APP_MODULES_META,
  AppModuleKey,
  AudienceMode,
} from '../types';

interface LockedModuleViewProps {
  moduleKey: AppModuleKey;
  mode: 'guest' | 'pending_auth' | 'partial_access';
  unlockedModules: AppModuleKey[];
  onGoToUnlockedModule: (mod: AppModuleKey) => void;
  // Guest sign-in props
  onSignIn?: () => Promise<void>;
  isSigningIn?: boolean;
  authError?: string | null;
  // Pending-auth request props
  audienceMode?: AudienceMode;
  userEmail?: string;
  userDisplayName?: string;
  existingRequest?: AccessRequestRecord | null;
  onSubmitRequest?: (displayName: string, message: string) => Promise<void>;
}

const MODULE_LOCK_COPY: Record<
  AppModuleKey,
  {
    headline: string;
    subtitle: string;
    highlights: string[];
  }
> = {
  explorer: {
    headline: 'Guia de Perfis, Lentes TEA/TDAH e Regulação',
    subtitle:
      'Acesse a leitura detalhada de cada perfil comportamental, adaptações práticas para TEA, TDAH e AuDHD, sinais de sobrecarga e perguntas de acolhimento e direcionamento.',
    highlights: [
      'Quadrante comportamental interativo para os ambientes Pais/Cuidadores e Autoconhecimento',
      'Lentes específicas de TEA, TDAH e AuDHD com sinais precoces de sobrecarga e regulação',
      'Biblioteca de frases e perguntas prontas para levar ao seu Roteiro de Direcionamento',
    ],
  },
  matrix: {
    headline: 'Matriz Comparativa de Perfis e Etapas',
    subtitle:
      'Compare os 4 perfis comportamentais lado a lado para enxergar onde focar em Sinais, Fricção, Necessidade e Combinado e quais abordagens evitar.',
    highlights: [
      'Visão panorâmica de intensidade (Alta, Média e Baixa) nas 4 etapas de direcionamento',
      'Comparação direta de objetivos e gatilhos a evitar em cada perfil comportamental',
      'Atalho imediato para inspecionar qualquer etapa no Guia de Perfis',
    ],
  },
  diagnostic: {
    headline: 'Leitura de Sinais Comportamentais',
    subtitle:
      'Mapeie o padrão comportamental em 6 sinais reais do cotidiano com leitura automática dos 2 eixos e tratamento transparente de perfis mistos.',
    highlights: [
      '6 sinais objetivos do dia a dia com leitura parcial já a partir da 3ª resposta',
      'Percentuais exatos nos eixos Ativo × Reflexivo e Tarefas × Pessoas',
      'Geração imediata de Roteiro de Direcionamento calibrado para o perfil identificado',
    ],
  },
  playbook: {
    headline: 'Roteiro de Direcionamento, Dicas e PDF A4',
    subtitle:
      'Monte planos práticos salvos na nuvem com foco em TEA, TDAH ou AuDHD, dicas de linguagem acolhedora, plano de regulação e exportação em PDF A4.',
    highlights: [
      'Dicas Inteligentes em cada etapa com trocas práticas de linguagem sem conflito',
      'Painel de Sinais de Sobrecarga e Regulação visível durante o planejamento',
      'Exportação em PDF A4 pronto para imprimir, revisar ou alinhar com família e escola',
    ],
  },
};

export const LockedModuleView: React.FC<LockedModuleViewProps> = ({
  moduleKey,
  mode,
  unlockedModules,
  onGoToUnlockedModule,
  onSignIn,
  isSigningIn = false,
  authError = null,
  audienceMode = 'parents',
  userEmail = '',
  userDisplayName = '',
  existingRequest = null,
  onSubmitRequest,
}) => {
  const copy = MODULE_LOCK_COPY[moduleKey];
  const fallbackModule: AppModuleKey = unlockedModules[0] ?? 'diagnostic';
  const fallbackMeta =
    APP_MODULES_META.find((m) => m.key === fallbackModule) ?? APP_MODULES_META[2];

  const [nameInput, setNameInput] = useState(
    existingRequest?.displayName || userDisplayName || '',
  );
  const [requestedEnv, setRequestedEnv] = useState<'parents' | 'self' | 'both'>(
    audienceMode,
  );
  const [messageInput, setMessageInput] = useState(() =>
    (existingRequest?.message || '').replace(/^\[Ambiente:[^\]]+\]\s*/i, ''),
  );
  const [submitting, setSubmitting] = useState(false);
  const [requestFeedback, setRequestFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (existingRequest) {
      setNameInput(existingRequest.displayName || userDisplayName || '');
      const raw = existingRequest.message || '';
      if (/\[Ambiente:\s*Ambos\]/i.test(raw)) {
        setRequestedEnv('both');
      } else if (/\[Ambiente:\s*Autoconhecimento/i.test(raw)) {
        setRequestedEnv('self');
      } else if (/\[Ambiente:\s*Pais/i.test(raw)) {
        setRequestedEnv('parents');
      }
      setMessageInput(raw.replace(/^\[Ambiente:[^\]]+\]\s*/i, ''));
    }
  }, [existingRequest, userDisplayName]);

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSubmitRequest) return;
    setSubmitting(true);
    setRequestFeedback(null);
    const envLabel =
      requestedEnv === 'both'
        ? 'Ambos'
        : requestedEnv === 'self'
          ? 'Autoconhecimento Atípico'
          : 'Pais e Cuidadores';
    const cleanBody = messageInput.replace(/^\[Ambiente:[^\]]+\]\s*/i, '').trim();
    const formattedMessage = cleanBody
      ? `[Ambiente: ${envLabel}] ${cleanBody}`
      : `[Ambiente: ${envLabel}]`;
    try {
      await onSubmitRequest(nameInput, formattedMessage);
      setRequestFeedback(
        'Solicitação enviada ao administrador. Assim que aprovada, seu ambiente e etapas serão liberados automaticamente.',
      );
    } catch {
      setRequestFeedback(
        'Não foi possível enviar a solicitação agora. Tente novamente em instantes.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const requestStatus = existingRequest?.status ?? null;

  return (
    <div className="mx-auto max-w-[740px] py-4 sm:py-8">
      <section className="space-y-6 rounded-2xl border border-[#E4E6EC] bg-white p-6 dark:border-[#242933] dark:bg-[#15181E] sm:p-8">
        {/* Lock Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
            <Lock className="h-4 w-4 text-[#B47610] dark:text-[#FBBF24]" />
            <span>
              {mode === 'guest'
                ? 'Modo degustação · Etapa bloqueada'
                : mode === 'pending_auth'
                  ? 'Conta aguardando liberação · Etapa bloqueada'
                  : 'Acesso parcial · Etapa bloqueada'}
            </span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-[#111318] dark:text-[#F1F5F9]">
            {copy.headline}
          </h1>

          <p className="text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
            {copy.subtitle}
          </p>
        </div>

        {/* Highlights of what this stage unlocks */}
        <div className="space-y-2.5 border-y border-[#E4E6EC] py-5 dark:border-[#242933]">
          <div className="font-mono text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
            O que você desbloqueia nesta etapa
          </div>
          <ul className="space-y-2">
            {copy.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[#333842] dark:text-[#CBD5E1]"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0E8A58] dark:text-[#34D399]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Mode 1: Guest Tasting Mode */}
        {mode === 'guest' && (
          <div className="space-y-4">
            <p className="text-xs leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
              Esta etapa é restrita a contas autorizadas pelo administrador. Entre com sua conta Google para acessar as etapas liberadas ou solicitar o acesso completo.
            </p>

            {authError && (
              <p
                role="alert"
                className="rounded-xl border border-[#FECACA] bg-[#FDF2F2] px-4 py-2.5 text-xs text-[#991B1B] dark:border-[#7F1D1D] dark:bg-[#2A1618] dark:text-[#FCA5A5]"
              >
                {authError}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              {onSignIn && (
                <button
                  type="button"
                  disabled={isSigningIn}
                  onClick={() => void onSignIn()}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#111318] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#272B36] disabled:opacity-60 dark:bg-[#F1F5F9] dark:text-[#111318] dark:hover:bg-white whitespace-nowrap"
                >
                  <LogIn className="h-4 w-4" />
                  {isSigningIn ? 'Conectando conta...' : 'Entrar com Google'}
                </button>
              )}

              <button
                type="button"
                onClick={() => onGoToUnlockedModule(fallbackModule)}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#D8DCE4] bg-white px-4 py-2 text-sm font-medium text-[#111318] transition-colors hover:bg-[#F1F3F6] dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#E2E8F0] dark:hover:bg-[#252B37] whitespace-nowrap"
              >
                <ArrowLeft className="h-4 w-4" />
                Voltar para {fallbackMeta.label} (aberto)
              </button>
            </div>
          </div>
        )}

        {/* Mode 2: Signed-in but awaiting admin approval */}
        {mode === 'pending_auth' && (
          <div className="space-y-4">
            <p className="text-xs leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
              Você está conectado como{' '}
              <strong className="font-semibold text-[#111318] dark:text-[#F1F5F9]">
                {userEmail}
              </strong>
              . Enquanto sua conta aguarda aprovação, você pode testar livremente a etapa{' '}
              <strong>{fallbackMeta.label}</strong> e enviar sua solicitação abaixo.
            </p>

            {requestStatus === 'rejected' ? (
              <div className="flex items-start gap-3 rounded-xl border border-[#FECACA] bg-[#FDF2F2] p-4 text-xs text-[#7F1D1D] dark:border-[#7F1D1D] dark:bg-[#2A1618] dark:text-[#FCA5A5]">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <div className="space-y-1">
                  <div className="font-semibold">Solicitação não aprovada</div>
                  <p className="leading-relaxed">
                    Sua solicitação anterior não foi aprovada pelo administrador. Caso precise de liberação, fale diretamente com o responsável pela plataforma.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit} className="space-y-3.5">
                {requestStatus === 'pending' && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-[#DCE1EA] bg-[#F7F9FC] p-3.5 text-xs text-[#333842] dark:border-[#2B3344] dark:bg-[#1A202C] dark:text-[#E2E8F0]">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B47610] dark:text-[#FBBF24]" />
                    <div className="space-y-0.5">
                      <div className="font-semibold text-[#111318] dark:text-white">
                        Solicitação pendente de aprovação
                      </div>
                      <p className="leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                        Assim que o administrador liberar seu acesso, os cadeados desaparecem automaticamente.
                      </p>
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <span className="block text-xs font-medium text-[#525866] dark:text-[#94A3B8]">
                    Qual ambiente você precisa acessar?
                  </span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {(
                      [
                        { id: 'parents', label: 'Pais e Cuidadores' },
                        { id: 'self', label: 'Autoconhecimento Atípico' },
                        { id: 'both', label: 'Ambos os ambientes' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setRequestedEnv(opt.id)}
                        className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                          requestedEnv === opt.id
                            ? 'border-[#111318] bg-[#111318] text-white dark:border-[#F1F5F9] dark:bg-[#F1F5F9] dark:text-[#111318]'
                            : 'border-[#D8DCE4] bg-[#FAFBFD] text-[#525866] hover:border-[#94A3B8] hover:text-[#111318] dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#9CA3AF] dark:hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="block space-y-1">
                    <span className="block text-xs font-medium text-[#525866] dark:text-[#94A3B8]">
                      Seu nome
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="Ex.: Ana Paula Silva"
                      className="w-full rounded-xl border border-[#D8DCE4] bg-[#FAFBFD] px-3.5 py-2 text-sm text-[#111318] outline-none transition-colors focus:border-[#111318] focus:bg-white dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#F1F5F9] dark:focus:border-[#94A3B8] dark:focus:bg-[#222836]"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="block text-xs font-medium text-[#525866] dark:text-[#94A3B8]">
                      Seu contexto ou motivo (opcional)
                    </span>
                    <input
                      type="text"
                      maxLength={240}
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      placeholder="Ex.: Mãe de criança com TEA / Adulto com TDAH"
                      className="w-full rounded-xl border border-[#D8DCE4] bg-[#FAFBFD] px-3.5 py-2 text-sm text-[#111318] outline-none transition-colors focus:border-[#111318] focus:bg-white dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#F1F5F9] dark:focus:border-[#94A3B8] dark:focus:bg-[#222836]"
                    />
                  </label>
                </div>

                {requestFeedback && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#E4E6EC] bg-[#F4F6FA] px-3.5 py-2.5 text-xs text-[#111318] dark:border-[#2B3344] dark:bg-[#1A202C] dark:text-[#E2E8F0]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E8A58] dark:text-[#34D399]" />
                    <span>{requestFeedback}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#111318] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#272B36] disabled:opacity-50 dark:bg-[#F1F5F9] dark:text-[#111318] dark:hover:bg-white whitespace-nowrap"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {submitting
                      ? 'Enviando...'
                      : requestStatus === 'pending'
                        ? 'Atualizar solicitação'
                        : 'Solicitar liberação ao administrador'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onGoToUnlockedModule(fallbackModule)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D8DCE4] bg-white px-4 py-2 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F1F3F6] dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#E2E8F0] dark:hover:bg-[#252B37] whitespace-nowrap"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Voltar para {fallbackMeta.label}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Mode 3: Authorized user with partial stage access */}
        {mode === 'partial_access' && (
          <div className="space-y-4">
            <p className="text-xs leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
              Sua conta{' '}
              <strong className="font-semibold text-[#111318] dark:text-[#F1F5F9]">
                {userEmail}
              </strong>{' '}
              está autorizada com{' '}
              <strong className="font-semibold tabular-nums text-[#111318] dark:text-[#F1F5F9]">
                {unlockedModules.length}/4 etapa{unlockedModules.length === 1 ? '' : 's'}
              </strong>{' '}
              liberada{unlockedModules.length === 1 ? '' : 's'}. Para desbloquear esta etapa ou receber o acesso completo, solicite a atualização ao administrador da plataforma.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              {unlockedModules.map((modKey) => {
                const meta = APP_MODULES_META.find((m) => m.key === modKey);
                if (!meta) return null;
                return (
                  <button
                    key={modKey}
                    type="button"
                    onClick={() => onGoToUnlockedModule(modKey)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#111318] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#272B36] dark:bg-[#F1F5F9] dark:text-[#111318] dark:hover:bg-white whitespace-nowrap"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Ir para {meta.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
