import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Compass,
  Info,
  Lock,
  LogIn,
  Moon,
  ShieldCheck,
  Sun,
  Users,
} from 'lucide-react';
import { DISC_ORDER, getProfiles } from '../data/discSpinData';
import { AUDIENCE_META, AudienceMode, BrandSettings, DiscKey } from '../types';
import { BrandMark } from './BrandMark';
import { DiscQuadrantSvg } from './DiscQuadrantSvg';

interface LandingViewProps {
  brand: BrandSettings;
  audienceMode: AudienceMode;
  onSelectAudienceMode: (mode: AudienceMode) => void;
  isDark: boolean;
  onToggleDark: () => void;
  onSignIn: () => Promise<void>;
  onTryFreeTasting: (mode?: AudienceMode) => void;
  isSigningIn: boolean;
  authError: string | null;
  isAuthorizedSession?: boolean;
  onEnterApp?: (mode?: AudienceMode) => void;
}

interface SequentialStep {
  num: string;
  tabName: string;
  tag: string;
  title: string;
  action: string;
  outcome: string;
}

const WORKFLOW_BY_AUDIENCE: Record<AudienceMode, SequentialStep[]> = {
  parents: [
    {
      num: '01',
      tabName: '1. Leitura de Sinais',
      tag: 'Comece aqui',
      title: 'Mapeie 6 sinais reais do cotidiano',
      action:
        'Responda pensando em situações recorrentes (transições de rotina, frustração, instruções, cansaço e decisões) — não em um dia atípico isolado.',
      outcome:
        'Resultado: você descobre o perfil principal (D, I, S ou C), se há perfil misto e a leitura exata nos 2 eixos comportamentais.',
    },
    {
      num: '02',
      tabName: '2. Guia de Perfis',
      tag: 'Entenda o porquê',
      title: 'Aplique a lente TEA, TDAH ou AuDHD e veja sinais de sobrecarga',
      action:
        'Abra o perfil identificado, selecione a lente neurodivergente certa no topo e consulte comunicação, adaptações práticas e alertas precoces de crise.',
      outcome:
        'Resultado: você entende o que motiva, como falar sem gerar disputa e como regular o corpo e o ambiente antes da sobrecarga escalar.',
    },
    {
      num: '03',
      tabName: '3. Matriz Comparativa',
      tag: 'Evite armadilhas',
      title: 'Compare onde concentrar energia e quais abordagens evitar',
      action:
        'Consulte lado a lado o peso de Sinais, Fricção, Necessidade e Combinado para cada perfil e identifique o que gera bloqueio ou resistência.',
      outcome:
        'Resultado: clareza rápida para ajustar expectativas em casa ou na escola sem cair em tentativas que só aumentam o desgaste.',
    },
    {
      num: '04',
      tabName: '4. Roteiro',
      tag: 'Transforme em ação',
      title: 'Monte combinados prontos com Dicas Inteligentes e PDF A4',
      action:
        'Crie um roteiro por contexto (manhã, lição, escola) seguindo Sinais → Fricção → Necessidade → Combinado, com trocas práticas de frases.',
      outcome:
        'Resultado: um plano concreto com frases do que evitar × o que usar, salvo na nuvem e exportável em PDF para alinhar família e escola.',
    },
  ],
  self: [
    {
      num: '01',
      tabName: '1. Leitura de Sinais',
      tag: 'Comece aqui',
      title: 'Observe 6 sinais do seu próprio ritmo',
      action:
        'Responda como você costuma iniciar tarefas, lidar com imprevistos, recarregar energia social e perceber quando está perto do limite.',
      outcome:
        'Resultado: você visualiza seu perfil predominante (D, I, S ou C) e sua posição nos eixos Ativo × Reflexivo e Tarefas × Pessoas.',
    },
    {
      num: '02',
      tabName: '2. Guia de Perfis',
      tag: 'Entenda seu funcionamento',
      title: 'Combine seu perfil com a lente TEA, TDAH ou AuDHD',
      action:
        'Selecione sua lente neurodivergente para ver estratégias de início de tarefa, conforto sensorial, sinais precoces de sobrecarga e autorregulação.',
      outcome:
        'Resultado: você troca culpa e mascaramento por estratégias concretas que respeitam seu nível de bateria executiva.',
    },
    {
      num: '03',
      tabName: '3. Matriz Comparativa',
      tag: 'Evite desgaste',
      title: 'Veja qual etapa merece mais cuidado no seu dia a dia',
      action:
        'Compare as 4 etapas entre os perfis para reconhecer por que certos métodos comuns de produtividade travam em você.',
      outcome:
        'Resultado: você identifica gatilhos recorrentes a evitar e descobre onde pequenas mudanças geram mais alívio.',
    },
    {
      num: '04',
      tabName: '4. Roteiro',
      tag: 'Transforme em ação',
      title: 'Construa seu plano pessoal de regulação e acordos em PDF',
      action:
        'Monte roteiros separados (casa, trabalho, estudos) em Sinais → Fricção → Necessidade → Combinado com Dicas Inteligentes de comunicação.',
      outcome:
        'Resultado: micro-acordos realistas, frases prontas para pedir adaptações e um guia em PDF A4 para consultar sempre que precisar.',
    },
  ],
};

const METHOD_STAGES_FLOW = [
  {
    code: 'S',
    title: 'Sinais',
    desc: 'Checar energia, sono, fome e carga sensorial antes de cobrar ou decidir.',
  },
  {
    code: 'P',
    title: 'Fricção',
    desc: 'Nomear o gatilho concreto que gera travamento, dispersão ou resistência.',
  },
  {
    code: 'I',
    title: 'Necessidade',
    desc: 'Traduzir a reação em necessidade real: pausa, previsibilidade ou passo menor.',
  },
  {
    code: 'N',
    title: 'Combinado',
    desc: 'Fechar um próximo passo curto, claro e visual com o corpo já regulado.',
  },
];

const CORE_CAPABILITIES = [
  {
    num: '01',
    title: 'Leitura de Sinais Comportamentais',
    description:
      'Questionário prático com 6 cenários reais do dia a dia, mapeamento instantâneo nos 2 eixos comportamentais e leitura transparente de perfis mistos.',
    span: 'lg:col-span-7',
  },
  {
    num: '02',
    title: 'Guia de Perfis + Lentes TEA, TDAH e AuDHD',
    description:
      'Consulte motivadores, estilo de comunicação, adaptações específicas por lente neurodivergente e sinais de sobrecarga com ações rápidas de regulação.',
    span: 'lg:col-span-5',
  },
  {
    num: '03',
    title: 'Matriz Comparativa S · P · I · N',
    description:
      'Compare lado a lado o peso de Sinais, Fricção, Necessidade e Combinado em cada perfil e veja quais abordagens evitar para não escalar crises.',
    span: 'lg:col-span-5',
  },
  {
    num: '04',
    title: 'Roteiro de Direcionamento com Dicas e PDF A4',
    description:
      'Crie planos salvos na nuvem por pessoa ou contexto, use Dicas Inteligentes com trocas de linguagem acolhedoras, registre acordos e baixe em PDF.',
    span: 'lg:col-span-7',
  },
];

export const LandingView: React.FC<LandingViewProps> = ({
  brand,
  audienceMode,
  onSelectAudienceMode,
  isDark,
  onToggleDark,
  onSignIn,
  onTryFreeTasting,
  isSigningIn,
  authError,
  isAuthorizedSession = false,
  onEnterApp,
}) => {
  const [previewProfile, setPreviewProfile] = useState<DiscKey>('D');
  const profiles = getProfiles(audienceMode);
  const activeProfile = profiles[previewProfile];
  const workflowSteps = WORKFLOW_BY_AUDIENCE[audienceMode];
  const isParents = audienceMode === 'parents';

  const handlePrimaryAction = (targetMode?: AudienceMode) => {
    const modeToUse = targetMode ?? audienceMode;
    onSelectAudienceMode(modeToUse);
    if (isAuthorizedSession && onEnterApp) {
      onEnterApp(modeToUse);
      return;
    }
    void onSignIn();
  };

  const handleTasting = (targetMode?: AudienceMode) => {
    const modeToUse = targetMode ?? audienceMode;
    onSelectAudienceMode(modeToUse);
    onTryFreeTasting(modeToUse);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8FA] text-[#111318] transition-colors duration-150 dark:bg-[#0D0F13] dark:text-[#EEF1F6]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-[#E4E6EC] bg-[#F7F8FA]/90 backdrop-blur-md dark:border-[#20242E] dark:bg-[#0D0F13]/90">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Single-element brand mark */}
          <a
            href="#inicio"
            className="shrink-0 transition-opacity hover:opacity-85"
          >
            <BrandMark brand={brand} />
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="Seções da apresentação"
            className="hidden items-center gap-6 md:flex"
          >
            <a
              href="#ambientes"
              className="py-1 text-sm font-medium text-[#525866] transition-colors hover:text-[#111318] dark:text-[#9CA3AF] dark:hover:text-white whitespace-nowrap shrink-0"
            >
              Dois ambientes
            </a>
            <a
              href="#como-funciona"
              className="py-1 text-sm font-medium text-[#525866] transition-colors hover:text-[#111318] dark:text-[#9CA3AF] dark:hover:text-white whitespace-nowrap shrink-0"
            >
              Passo a passo
            </a>
            <a
              href="#recursos"
              className="py-1 text-sm font-medium text-[#525866] transition-colors hover:text-[#111318] dark:text-[#9CA3AF] dark:hover:text-white whitespace-nowrap shrink-0"
            >
              Recursos
            </a>
            <a
              href="#acesso"
              className="py-1 text-sm font-medium text-[#525866] transition-colors hover:text-[#111318] dark:text-[#9CA3AF] dark:hover:text-white whitespace-nowrap shrink-0"
            >
              Acesso
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              disabled={isSigningIn}
              onClick={() => handlePrimaryAction()}
              className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-lg bg-[#111318] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#272B36] disabled:opacity-60 dark:bg-[#F1F5F9] dark:text-[#111318] dark:hover:bg-white whitespace-nowrap shrink-0"
            >
              {isAuthorizedSession ? (
                <>
                  Abrir aplicativo
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  <LogIn className="h-3.5 w-3.5" />
                  {isSigningIn ? 'Entrando...' : 'Entrar com Google'}
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="inicio" className="mx-auto w-full max-w-[1200px] flex-1 px-4 sm:px-6">
        {/* Hero Section: Proposition + Live Interactive Behavioral Preview */}
        <section className="grid grid-cols-1 items-stretch gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:py-20">
          <div className="flex flex-col justify-between gap-7 lg:col-span-6">
            <div className="space-y-5">
              <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                Leitura Comportamental e Direcionamento · TEA, TDAH e AuDHD
              </p>
              <h1
                className="font-semibold tracking-tight text-[#111318] dark:text-[#F8FAFC] [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.15rem)', lineHeight: 1.12 }}
              >
                Entenda o comportamento atípico e direcione com clareza e acolhimento.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                Uma base prática de leitura comportamental em dois ambientes separados — um para <strong>pais, cuidadores e educadores</strong> e outro para <strong>pessoas atípicas</strong> — unindo perfis de ritmo, lentes de TEA/TDAH/AuDHD, manejo de sobrecarga e combinados que funcionam na rotina real.
              </p>
            </div>

            {/* Dual Environment Quick Selector right in Hero */}
            <div className="space-y-2.5">
              <div className="font-mono text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                Escolha seu ambiente para explorar:
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {(['parents', 'self'] as AudienceMode[]).map((mode) => {
                  const meta = AUDIENCE_META[mode];
                  const active = audienceMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => onSelectAudienceMode(mode)}
                      className={`flex flex-col items-start gap-1 rounded-xl border p-3.5 text-left transition-colors ${
                        active
                          ? 'border-[#111318] bg-[#111318] text-white dark:border-[#F1F5F9] dark:bg-[#F1F5F9] dark:text-[#111318]'
                          : 'border-[#DCE1EA] bg-white text-[#111318] hover:border-[#94A3B8] dark:border-[#242933] dark:bg-[#15181E] dark:text-[#F1F5F9] dark:hover:border-[#3E4758]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 text-xs font-semibold">
                        {mode === 'parents' ? (
                          <Users className="h-3.5 w-3.5" />
                        ) : (
                          <Compass className="h-3.5 w-3.5" />
                        )}
                        {meta.label}
                      </span>
                      <span
                        className={`text-[11px] leading-snug ${
                          active
                            ? 'text-white/80 dark:text-[#111318]/75'
                            : 'text-[#64748B] dark:text-[#94A3B8]'
                        }`}
                      >
                        {mode === 'parents'
                          ? 'Apoiar crianças, jovens e familiares'
                          : 'Entender seu próprio ritmo e limites'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={isSigningIn}
                  onClick={() => handlePrimaryAction()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#111318] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#272B36] disabled:opacity-60 dark:bg-[#F1F5F9] dark:text-[#111318] dark:hover:bg-white whitespace-nowrap shrink-0"
                >
                  {isAuthorizedSession ? (
                    <>
                      Entrar em {AUDIENCE_META[audienceMode].shortLabel}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      <LogIn className="h-4 w-4" />
                      {isSigningIn ? 'Conectando conta...' : 'Entrar com conta Google'}
                    </>
                  )}
                </button>
                {!isAuthorizedSession && (
                  <button
                    type="button"
                    onClick={() => handleTasting()}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D8DCE4] bg-white px-5 py-2.5 text-sm font-medium text-[#111318] transition-colors hover:bg-[#F1F3F6] dark:border-[#2E3442] dark:bg-[#15181E] dark:text-[#E2E8F0] dark:hover:bg-[#1E232E] whitespace-nowrap shrink-0"
                  >
                    Testar leitura de sinais grátis
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
                <a
                  href="#como-funciona"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#525866] underline decoration-[#94A3B8]/60 underline-offset-4 transition-colors hover:text-[#111318] dark:text-[#9CA3AF] dark:hover:text-white whitespace-nowrap"
                >
                  Ver passo a passo de uso
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
              </div>

              {authError && (
                <p
                  role="alert"
                  className="rounded-xl border border-[#FECACA] bg-[#FDF2F2] px-4 py-2.5 text-xs text-[#991B1B] dark:border-[#7F1D1D] dark:bg-[#2A1618] dark:text-[#FCA5A5]"
                >
                  {authError}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                <span>2 ambientes dedicados</span>
                <span aria-hidden="true">·</span>
                <span>Lentes TEA, TDAH e AuDHD</span>
                <span aria-hidden="true">·</span>
                <span>Sinais de sobrecarga e regulação</span>
              </div>
            </div>
          </div>

          {/* Interactive Quadrant Preview Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E4E6EC] bg-white p-6 dark:border-[#242933] dark:bg-[#15181E] lg:col-span-6">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-[#111318] dark:text-[#F1F5F9]">
                  Experimente a bússola comportamental
                </h2>
                <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Prévia no ambiente <strong>{AUDIENCE_META[audienceMode].label}</strong> · clique em um perfil
                </p>
              </div>
              <span className={`font-mono text-xs font-semibold ${activeProfile.colors.text}`}>
                Perfil {activeProfile.letra}
              </span>
            </div>

            <div className="my-3">
              <DiscQuadrantSvg
                selectedProfile={previewProfile}
                onSelectProfile={setPreviewProfile}
                isDark={isDark}
              />
            </div>

            <div className="space-y-2.5 border-t border-[#E4E6EC] pt-4 dark:border-[#242933]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-[#111318] dark:text-[#F1F5F9]">
                  {activeProfile.nomeCompleto}
                </span>
                <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {activeProfile.eixo} · {activeProfile.ritmo_geral}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#525866] dark:text-[#CBD5E1]">
                {activeProfile.comoLidar}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[11px] sm:grid-cols-4">
                {activeProfile.etapas.map((et) => (
                  <div
                    key={et.codigo}
                    className="rounded-lg bg-[#F4F6F9] px-2.5 py-1.5 dark:bg-[#1C2029]"
                  >
                    <div className="text-[#64748B] dark:text-[#94A3B8]">{et.tituloCurto}</div>
                    <div
                      className={`mt-0.5 font-semibold ${
                        et.nivelNumerico === 3
                          ? activeProfile.colors.text
                          : 'text-[#111318] dark:text-[#E2E8F0]'
                      }`}
                    >
                      {et.intensidade}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Dois Ambientes Separados + 4 Perfis */}
        <section
          id="ambientes"
          className="scroll-mt-24 border-t border-[#E4E6EC] py-14 dark:border-[#20242E]"
        >
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                Dois ambientes separados
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-[#111318] dark:text-[#F1F5F9] sm:text-3xl [text-wrap:balance]">
                Cada contexto fala a língua certa — sem misturar quem cuida com quem vive a experiência.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* Environment 1: Pais e Cuidadores */}
              <article className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E4E6EC] bg-white p-6 dark:border-[#242933] dark:bg-[#15181E]">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#111318] dark:text-[#F1F5F9]">
                      <Users className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
                      Ambiente 01 · Pais e Cuidadores
                    </span>
                    {audienceMode === 'parents' && (
                      <span className="font-mono text-[11px] font-medium text-[#0284C7] dark:text-[#38BDF8]">
                        Selecionado
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-[#111318] dark:text-[#F1F5F9]">
                    Para pais, mães, cuidadores e educadores
                  </h3>
                  <p className="text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                    Traduza reações intensas, travamentos, recusa de rotina ou dispersão em leitura clara de necessidade. Tenha frases acolhedoras prontas, prevenção de sobrecarga e combinados que reduzem desgaste em casa e na escola.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 border-t border-[#E4E6EC] pt-4 dark:border-[#242933]">
                  <button
                    type="button"
                    onClick={() => handleTasting('parents')}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#111318] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#272B36] dark:bg-[#F1F5F9] dark:text-[#111318] dark:hover:bg-white"
                  >
                    Abrir ambiente Pais
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectAudienceMode('parents')}
                    className="inline-flex min-h-[38px] items-center rounded-lg border border-[#D8DCE4] bg-white px-3.5 py-2 text-xs font-medium text-[#525866] transition-colors hover:text-[#111318] dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#9CA3AF] dark:hover:text-white"
                  >
                    Pré-visualizar abaixo
                  </button>
                </div>
              </article>

              {/* Environment 2: Autoconhecimento Atípico */}
              <article className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E4E6EC] bg-white p-6 dark:border-[#242933] dark:bg-[#15181E]">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#111318] dark:text-[#F1F5F9]">
                      <Compass className="h-4 w-4 text-[#0E8A58] dark:text-[#34D399]" />
                      Ambiente 02 · Autoconhecimento Atípico
                    </span>
                    {audienceMode === 'self' && (
                      <span className="font-mono text-[11px] font-medium text-[#0E8A58] dark:text-[#34D399]">
                        Selecionado
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-[#111318] dark:text-[#F1F5F9]">
                    Para jovens e adultos neurodivergentes (TEA / TDAH)
                  </h3>
                  <p className="text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                    Mapeie seu próprio padrão de energia, foco, comunicação e limites sensoriais. Construa combinados realistas consigo mesmo e com pessoas próximas sem mascaramento excessivo ou culpa.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 border-t border-[#E4E6EC] pt-4 dark:border-[#242933]">
                  <button
                    type="button"
                    onClick={() => handleTasting('self')}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#111318] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#272B36] dark:bg-[#F1F5F9] dark:text-[#111318] dark:hover:bg-white"
                  >
                    Abrir ambiente Autoconhecimento
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectAudienceMode('self')}
                    className="inline-flex min-h-[38px] items-center rounded-lg border border-[#D8DCE4] bg-white px-3.5 py-2 text-xs font-medium text-[#525866] transition-colors hover:text-[#111318] dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#9CA3AF] dark:hover:text-white"
                  >
                    Pré-visualizar abaixo
                  </button>
                </div>
              </article>
            </div>

            {/* 4 Profiles Grid for currently selected environment */}
            <div className="grid grid-cols-1 gap-8 pt-4 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5">
                <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Perfis no ambiente {AUDIENCE_META[audienceMode].shortLabel}
                </p>
                <h3 className="text-xl font-semibold tracking-tight text-[#111318] dark:text-[#F1F5F9] sm:text-2xl [text-wrap:balance]">
                  {isParents
                    ? 'A mesma orientação não funciona para todos os perfis — nem para todas as neurodivergências.'
                    : 'Entender seu estilo comportamental evita forçar métodos que só aumentam sua exaustão.'}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                  {isParents
                    ? 'Uma pessoa de perfil Dominância (D) reage melhor a escolhas claras e diretas, enquanto um perfil Conformidade (C) precisa entender a lógica e a previsibilidade antes de agir. A Bússola Atípica traduz esse padrão em passos simples.'
                    : 'Quem tem perfil Ativo (D ou I) precisa de movimento, clareza rápida ou estímulo de interesse; quem tem perfil Reflexivo (S ou C) precisa de transição calma, previsibilidade e tempo de processamento sem pressão.'}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {DISC_ORDER.map((k) => {
                  const p = profiles[k];
                  const highStages = p.etapas
                    .filter((et) => et.nivelNumerico === 3)
                    .map((et) => et.tituloCurto)
                    .join(' e ');
                  return (
                    <article
                      key={k}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E4E6EC] bg-white p-5 dark:border-[#242933] dark:bg-[#15181E]"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="text-base font-semibold text-[#111318] dark:text-[#F1F5F9]">
                            <span className={`mr-1.5 font-mono font-bold ${p.colors.text}`}>
                              {p.letra}
                            </span>
                            {p.nomeCurto}
                          </h4>
                          <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                            {p.eixoCurto}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                          {p.resumo}
                        </p>
                      </div>
                      <div className="border-t border-[#E4E6EC] pt-3 font-mono text-[11px] text-[#525866] dark:border-[#242933] dark:text-[#94A3B8]">
                        Foco principal:{' '}
                        <strong className="font-semibold text-[#111318] dark:text-[#E2E8F0]">
                          {highStages}
                        </strong>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Passo a passo sequencial de uso do app */}
        <section
          id="como-funciona"
          className="scroll-mt-24 border-t border-[#E4E6EC] py-14 dark:border-[#20242E]"
        >
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
              Passo a passo · Ordem recomendada no menu ({AUDIENCE_META[audienceMode].label})
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[#111318] dark:text-[#F1F5F9] sm:text-3xl [text-wrap:balance]">
              {isParents
                ? 'Siga as 4 etapas em sequência para sair da observação e chegar a combinados reais.'
                : 'Siga as 4 etapas em sequência para entender seu ritmo e montar acordos sustentáveis.'}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
              O menu superior da plataforma já segue exatamente a ordem certa de uso: comece observando os sinais, aprofunde com a lente neurodivergente, evite armadilhas na matriz e transforme tudo em ação prática no roteiro.
            </p>
          </div>

          {/* Visual 4-step sequence strip matching top nav */}
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {workflowSteps.map((step, idx) => (
              <div
                key={step.num}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#DCE1EA] bg-white px-3.5 py-2.5 dark:border-[#242933] dark:bg-[#15181E]"
              >
                <div className="min-w-0">
                  <div className="font-mono text-[11px] font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                    Passo {step.num}
                  </div>
                  <div className="truncate text-xs font-semibold text-[#111318] dark:text-[#F1F5F9]">
                    {step.tabName.replace(/^\d+\.\s*/, '')}
                  </div>
                </div>
                {idx < workflowSteps.length - 1 && (
                  <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-[#94A3B8] sm:block" />
                )}
              </div>
            ))}
          </div>

          {/* Detailed 4-Step Sequential Cards */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {workflowSteps.map((step) => (
              <article
                key={step.num}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E4E6EC] bg-white p-6 dark:border-[#242933] dark:bg-[#15181E]"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-semibold tabular-nums text-[#111318] dark:text-[#F1F5F9]">
                      {step.tabName}
                    </span>
                    <span className="text-[11px] text-[#0284C7] dark:text-[#38BDF8]">
                      {step.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#111318] dark:text-[#F1F5F9]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#333842] dark:text-[#CBD5E1]">
                    {step.action}
                  </p>
                </div>
                <p className="border-t border-[#E4E6EC] pt-3.5 text-xs leading-relaxed text-[#525866] dark:border-[#242933] dark:text-[#94A3B8]">
                  <strong className="font-semibold text-[#111318] dark:text-[#E2E8F0]">
                    {step.outcome.split(':')[0]}:
                  </strong>
                  {step.outcome.slice(step.outcome.indexOf(':') + 1)}
                </p>
              </article>
            ))}
          </div>

          {/* Inside Step 4: The S · P · I · N Action Sequence */}
          <div className="mt-6 rounded-2xl border border-[#E4E6EC] bg-white p-6 dark:border-[#242933] dark:bg-[#15181E]">
            <div className="space-y-1">
              <div className="font-mono text-xs font-semibold text-[#111318] dark:text-[#F1F5F9]">
                Na prática: as 4 fases dentro do Roteiro (S · P · I · N)
              </div>
              <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                Regule primeiro, combine depois — cada roteiro conduz você nesta ordem para gerar cooperação real sem escalar crises:
              </p>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {METHOD_STAGES_FLOW.map((stage) => (
                <div
                  key={stage.code}
                  className="rounded-xl bg-[#F4F6F9] p-3.5 dark:bg-[#1B1F28]"
                >
                  <div className="font-mono text-xs font-semibold text-[#111318] dark:text-[#F1F5F9]">
                    <span className="text-[#0284C7] dark:text-[#38BDF8]">{stage.code}</span> ·{' '}
                    {stage.title}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                    {stage.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Two Axes Reading Guide */}
          <div className="mt-6 grid grid-cols-1 gap-5 rounded-2xl border border-[#E4E6EC] bg-white p-6 dark:border-[#242933] dark:bg-[#15181E] md:grid-cols-2">
            <div className="space-y-1.5">
              <div className="font-mono text-xs font-semibold text-[#111318] dark:text-[#F1F5F9]">
                Eixo vertical · Ativo × Reflexivo
              </div>
              <p className="text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                Mostra o <strong>ritmo de resposta e energia</strong>. Perfis <strong>Ativos (D e I)</strong> reagem rápido, precisam de movimento ou clareza objetiva e se frustram com espera sem propósito. Perfis <strong>Reflexivos (S e C)</strong> precisam de tempo para processar, aviso prévio em transições e ambiente sem pressa artificial.
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="font-mono text-xs font-semibold text-[#111318] dark:text-[#F1F5F9]">
                Eixo horizontal · Tarefas × Pessoas
              </div>
              <p className="text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                Mostra o <strong>foco que traz segurança</strong>. Perfis orientados a <strong>Tarefas (D e C)</strong> se regulam com regras claras, objetivos concretos e lógica visível. Perfis orientados a <strong>Pessoas (I e S)</strong> se regulam com vínculo, validação emocional, clima seguro e reconhecimento genuíno.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Asymmetric Bento of Included Modules */}
        <section
          id="recursos"
          className="scroll-mt-24 border-t border-[#E4E6EC] py-14 dark:border-[#20242E]"
        >
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
              O que você encontra na plataforma
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[#111318] dark:text-[#F1F5F9] sm:text-3xl [text-wrap:balance]">
              Da leitura inicial de sinais ao roteiro de direcionamento e regulação em PDF.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {CORE_CAPABILITIES.map((cap) => (
              <article
                key={cap.num}
                className={`rounded-2xl border border-[#E4E6EC] bg-white p-6 dark:border-[#242933] dark:bg-[#15181E] ${cap.span}`}
              >
                <div className="font-mono text-xs tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                  {cap.num}.
                </div>
                <h3 className="mt-2 text-lg font-semibold text-[#111318] dark:text-[#F1F5F9]">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                  {cap.description}
                </p>
              </article>
            ))}
          </div>

          {/* Non-clinical Educational Notice */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#DCE1EA] bg-white p-5 dark:border-[#242933] dark:bg-[#15181E]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7] dark:text-[#38BDF8]" />
            <p className="text-xs leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
              <strong className="font-semibold text-[#111318] dark:text-[#F1F5F9]">
                Aviso educacional importante:
              </strong>{' '}
              a Bússola Atípica é uma ferramenta de organização comportamental, comunicação e apoio cotidiano. Ela <strong>não realiza diagnóstico clínico</strong> nem substitui acompanhamento médico, psicológico, neuropsicológico ou terapêutico.
            </p>
          </div>
        </section>

        {/* Section 4: Access Control Conversion Block */}
        <section
          id="acesso"
          className="scroll-mt-24 border-t border-[#E4E6EC] py-14 dark:border-[#20242E]"
        >
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E4E6EC] bg-white p-8 dark:border-[#242933] dark:bg-[#15181E] md:flex-row md:items-center">
            <div className="max-w-xl space-y-2.5">
              <div className="flex items-center gap-2 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                <ShieldCheck className="h-4 w-4 text-[#0E8A58] dark:text-[#34D399]" />
                <span>Controle de acesso por conta autorizada</span>
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#111318] dark:text-[#F1F5F9] [text-wrap:balance]">
                Comece gratuitamente pela Leitura de Sinais ou libere o acesso completo.
              </h2>
              <p className="text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                Experimente gratuitamente a etapa de <strong>Leitura de Sinais</strong> nos dois ambientes sem cadastro, ou entre com sua conta Google para solicitar liberação ao Guia de Perfis (com lentes TEA/TDAH/AuDHD), Matriz Comparativa e Roteiro de Direcionamento com PDF.
              </p>
            </div>

            <div className="flex flex-col items-start gap-2.5 shrink-0 md:items-end">
              <div className="flex flex-wrap items-center gap-2.5">
                {!isAuthorizedSession && (
                  <button
                    type="button"
                    onClick={() => handleTasting()}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D8DCE4] bg-white px-4 py-2.5 text-sm font-medium text-[#111318] transition-colors hover:bg-[#F1F3F6] dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#E2E8F0] dark:hover:bg-[#252B37] whitespace-nowrap shrink-0"
                  >
                    Testar leitura grátis
                  </button>
                )}
                <button
                  type="button"
                  disabled={isSigningIn}
                  onClick={() => handlePrimaryAction()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#111318] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#272B36] disabled:opacity-60 dark:bg-[#F1F5F9] dark:text-[#111318] dark:hover:bg-white whitespace-nowrap shrink-0"
                >
                  {isAuthorizedSession ? (
                    <>
                      Acessar plataforma
                      <ArrowRight className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      <Lock className="h-4 w-4" />
                      {isSigningIn ? 'Entrando...' : 'Entrar com Google'}
                    </>
                  )}
                </button>
              </div>
              <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                Leitura de Sinais aberta para degustação · Demais etapas por liberação
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="mt-auto border-t border-[#E4E6EC] dark:border-[#20242E]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-[#64748B] dark:text-[#94A3B8] sm:flex-row sm:items-center sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#inicio"
              className="shrink-0 transition-opacity hover:opacity-85"
            >
              <BrandMark brand={brand} size="sm" />
            </a>
            <span aria-hidden="true">·</span>
            <span>Leitura Comportamental e Direcionamento para TEA, TDAH e AuDHD</span>
          </div>

          <button
            type="button"
            onClick={onToggleDark}
            className="inline-flex min-h-[34px] items-center gap-2 rounded-lg border border-[#D8DCE4] bg-white px-3 py-1.5 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F1F3F6] dark:border-[#2E3442] dark:bg-[#15181E] dark:text-[#E2E8F0] dark:hover:bg-[#1E232E] whitespace-nowrap shrink-0"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5" />
                Tema claro
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" />
                Tema escuro
              </>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
};
