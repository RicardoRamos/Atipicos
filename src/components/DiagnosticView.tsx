import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Compass,
  FileText,
  Info,
  RotateCcw,
  Scale,
} from 'lucide-react';
import {
  DISC_ORDER,
  getDiagnosticQuestions,
  getProfiles,
} from '../data/discSpinData';
import { AudienceMode, DiscKey } from '../types';
import { evaluateDiagnostic } from '../utils/diagnostic';
import { DiscQuadrantSvg } from './DiscQuadrantSvg';

interface DiagnosticViewProps {
  audienceMode: AudienceMode;
  isDark: boolean;
  answers: Record<string, string>;
  preferredTieProfile: DiscKey | null;
  onSelectOption: (questionId: string, optionId: string) => void;
  onSelectTieProfile: (profile: DiscKey) => void;
  onReset: () => void;
  onApplyProfileToExplorer: (profile: DiscKey) => void;
  onCreatePlaybookForProfile: (profile: DiscKey, contextNote?: string) => void;
}

const STEPS_BY_AUDIENCE: Record<
  AudienceMode,
  Array<{ num: string; title: string; desc: string }>
> = {
  parents: [
    {
      num: '01',
      title: 'Observe o cotidiano real',
      desc: 'Pense em situações comuns de casa ou da escola (mudança de rotina, lição, conversas e frustrações), não apenas em um dia atípico isolado.',
    },
    {
      num: '02',
      title: 'Marque os sinais mais frequentes',
      desc: 'Com 3 respostas já aparece uma leitura parcial; completar as 6 gera alta clareza. Clique novamente em uma opção caso queira desmarcar.',
    },
    {
      num: '03',
      title: 'Aplique no Guia ou Roteiro',
      desc: 'Veja a posição no quadrante (resolva empates se houver) e clique em “Criar roteiro” para gerar combinados e frases já adaptados.',
    },
  ],
  self: [
    {
      num: '01',
      title: 'Observe seu padrão natural',
      desc: 'Responda pensando em como você realmente funciona quando está sem máscara social, em casa, nos estudos ou no trabalho.',
    },
    {
      num: '02',
      title: 'Marque o que mais ressoa',
      desc: 'A partir de 3 respostas o mapa já se desenha ao vivo; completar as 6 traz mais precisão. Você pode ajustar qualquer opção quando quiser.',
    },
    {
      num: '03',
      title: 'Leve para seu Guia ou Roteiro',
      desc: 'Explore a lente TEA/TDAH/AuDHD e crie seu roteiro pessoal de regulação, limites e combinados práticos.',
    },
  ],
};

export const DiagnosticView: React.FC<DiagnosticViewProps> = ({
  audienceMode,
  isDark,
  answers,
  preferredTieProfile,
  onSelectOption,
  onSelectTieProfile,
  onReset,
  onApplyProfileToExplorer,
  onCreatePlaybookForProfile,
}) => {
  const [showGuide, setShowGuide] = useState(true);

  const isParents = audienceMode === 'parents';
  const questions = useMemo(
    () => getDiagnosticQuestions(audienceMode),
    [audienceMode],
  );
  const profiles = useMemo(() => getProfiles(audienceMode), [audienceMode]);

  const analysis = useMemo(
    () => evaluateDiagnostic(answers, preferredTieProfile, audienceMode),
    [answers, preferredTieProfile, audienceMode],
  );

  const primaryProfile = analysis.primary ? profiles[analysis.primary] : null;
  const remainingQuestions = analysis.totalQuestions - analysis.count;

  const firstUnansweredQuestion = useMemo(
    () => questions.find((q) => !answers[q.id]) ?? null,
    [answers, questions],
  );

  const handleScrollToNextPending = () => {
    if (!firstUnansweredQuestion) return;
    const el = document.getElementById(`diag-q-${firstUnansweredQuestion.id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const secondaryLabel = useMemo(() => {
    if (!analysis.primary) return '';
    if (analysis.isPureProfile) {
      return 'Perfil predominante puro';
    }
    if (analysis.secondaryProfiles.length === 1) {
      const sec = profiles[analysis.secondaryProfiles[0]];
      return `Tendência secundária: ${sec.letra} (${sec.nomeCurto})`;
    }
    if (analysis.secondaryProfiles.length > 1) {
      return `Tendências secundárias: ${analysis.secondaryProfiles.join(' e ')}`;
    }
    return 'Perfil predominante';
  }, [analysis, profiles]);

  const buildPlaybookContextNote = (): string => {
    if (!primaryProfile) return '';
    const pctSummary = DISC_ORDER.filter((k) => analysis.percentages[k] > 0)
      .map((k) => `${k} ${analysis.percentages[k]}%`)
      .join(' · ');
    const tieNote = analysis.isTie
      ? ` (priorizado após empate entre ${analysis.tiedProfiles.join(' e ')})`
      : '';
    const envLabel = isParents ? 'Pais e Cuidadores' : 'Autoconhecimento Atípico';
    return `Leitura de Sinais · ${envLabel} (${analysis.count}/${analysis.totalQuestions} sinais): ${primaryProfile.nomeCompleto}${tieNote}. Distribuição: ${pctSummary}.`;
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#111318] dark:text-[#F1F5F9] sm:text-3xl [text-wrap:balance]">
            {isParents
              ? 'Leitura de Sinais Comportamentais'
              : 'Mapeamento do Meu Perfil Comportamental'}
          </h1>
          <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
            {isParents
              ? 'Marque os sinais observados no cotidiano para mapear o ritmo, o estilo de comunicação e o melhor caminho de direcionamento sem gerar sobrecarga.'
              : 'Responda aos 6 sinais do dia a dia para visualizar seu estilo predominante, entender seus gatilhos e gerar um roteiro prático de autocuidado e comunicação.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs tabular-nums text-[#525866] dark:text-[#94A3B8]">
            {analysis.count} de {analysis.totalQuestions} sinais
          </span>
          <button
            type="button"
            aria-expanded={showGuide}
            onClick={() => setShowGuide((prev) => !prev)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#D8DCE4] bg-white px-3 py-1.5 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F1F3F6] dark:border-[#2E3442] dark:bg-[#15181E] dark:text-[#E2E8F0] dark:hover:bg-[#1E232E] whitespace-nowrap shrink-0"
          >
            <Compass className="h-3.5 w-3.5" />
            Como fazer a leitura
            {showGuide ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
          {analysis.count > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#D8DCE4] bg-white px-3 py-1.5 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F1F3F6] dark:border-[#2E3442] dark:bg-[#15181E] dark:text-[#E2E8F0] dark:hover:bg-[#1E232E] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reiniciar
            </button>
          )}
        </div>
      </section>

      {/* Ethical & Educational Disclaimer (quiet, non-alarming) */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#E4E6EC] bg-white px-4 py-3 text-xs leading-relaxed text-[#525866] dark:border-[#242933] dark:bg-[#15181E] dark:text-[#9CA3AF]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7] dark:text-[#38BDF8]" />
        <p>
          <strong className="font-semibold text-[#111318] dark:text-[#E2E8F0]">
            Ferramenta educativa de apoio comportamental:
          </strong>{' '}
          esta leitura mapeia preferências de ritmo, comunicação e direcionamento no dia a dia. Ela não é um teste diagnóstico clínico e não substitui avaliação médica, psicológica ou neuropsicológica.
        </p>
      </div>

      {/* Practical 3-Step Guide */}
      {showGuide && (
        <section
          aria-label="Passo a passo para uma leitura eficiente"
          className="rounded-2xl border border-[#E4E6EC] bg-white p-5 dark:border-[#242933] dark:bg-[#15181E]"
        >
          <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-sm font-semibold text-[#111318] dark:text-[#F1F5F9]">
              Como fazer uma leitura comportamental precisa em 3 passos
            </h2>
            <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
              Ritmo (Ativo × Reflexivo) · Foco (Tarefas × Pessoas)
            </span>
          </div>
          <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {STEPS_BY_AUDIENCE[audienceMode].map((step) => (
              <li key={step.num} className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                    {step.num}.
                  </span>
                  <span className="text-sm font-semibold text-[#111318] dark:text-[#F1F5F9]">
                    {step.title}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E4E6EC] dark:bg-[#242933]">
          <div
            className="h-full rounded-full bg-[#111318] dark:bg-[#F1F5F9]"
            style={{
              width: `${(analysis.count / analysis.totalQuestions) * 100}%`,
              transition: 'width 200ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <span>
            {analysis.count === 0
              ? isParents
                ? 'Comece pelo item 01 abaixo marcando o comportamento mais frequente no dia a dia.'
                : 'Comece pelo item 01 abaixo marcando a resposta que mais se aproxima de como você funciona.'
              : analysis.isComplete
                ? 'Todas as 6 observações foram preenchidas — leitura pronta para aplicar no guia e no roteiro.'
                : `Faltam ${remainingQuestions} ${remainingQuestions === 1 ? 'sinal' : 'sinais'} para completar a leitura com precisão máxima.`}
          </span>
          {!analysis.isComplete && analysis.count > 0 && firstUnansweredQuestion && (
            <button
              type="button"
              onClick={handleScrollToNextPending}
              className="inline-flex items-center gap-1 font-medium text-[#111318] underline decoration-[#94A3B8]/60 underline-offset-4 transition-colors hover:decoration-[#111318] dark:text-[#E2E8F0] dark:hover:text-white whitespace-nowrap"
            >
              Ir para próxima pendente
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Two-Zone Split: Questions (Left) + Live Quadrant & Result (Right) */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Questions List */}
        <div className="space-y-6 lg:col-span-7">
          {questions.map((q, qIdx) => {
            const currentVal = answers[q.id];
            return (
              <fieldset
                key={q.id}
                id={`diag-q-${q.id}`}
                className="rounded-2xl border border-[#E4E6EC] bg-white p-6 dark:border-[#242933] dark:bg-[#15181E]"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                      0{qIdx + 1}. {q.contexto}
                    </div>
                    <legend className="text-base font-semibold text-[#111318] dark:text-[#F1F5F9]">
                      {q.pergunta}
                    </legend>
                  </div>
                  <span
                    className={`font-mono text-[11px] shrink-0 ${
                      currentVal
                        ? 'font-medium text-[#0E8A58] dark:text-[#34D399]'
                        : 'text-[#64748B] dark:text-[#94A3B8]'
                    }`}
                  >
                    {currentVal ? 'Respondida' : 'Pendente'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {q.opcoes.map((opt) => {
                    const isChecked = currentVal === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={isChecked}
                        onClick={() => onSelectOption(q.id, opt.id)}
                        className={`flex flex-col items-start gap-1 rounded-xl border p-4 text-left transition-colors duration-150 ${
                          isChecked
                            ? 'border-[#111318] bg-[#F4F6FA] dark:border-[#F1F5F9] dark:bg-[#1F2532]'
                            : 'border-[#E4E6EC] bg-transparent hover:border-[#CBD5E1] hover:bg-[#FAFBFD] dark:border-[#262C38] dark:hover:border-[#3A4254] dark:hover:bg-[#1A1E27]'
                        }`}
                      >
                        <span className="text-sm font-medium leading-snug text-[#111318] dark:text-[#F1F5F9]">
                          {opt.label}
                        </span>
                        <span className="text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                          {opt.detail}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            );
          })}
        </div>

        {/* Sticky Live Quadrant & Profile Result */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
          <div className="rounded-2xl border border-[#E4E6EC] bg-white p-6 dark:border-[#242933] dark:bg-[#15181E]">
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <h2 className="text-base font-semibold text-[#111318] dark:text-[#F1F5F9]">
                Mapeamento ao vivo
              </h2>
              <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                {analysis.count === 0
                  ? 'Aguardando respostas'
                  : analysis.isTie
                    ? analysis.isComplete
                      ? 'Empate técnico'
                      : 'Leitura parcial · empate'
                    : analysis.isComplete
                      ? 'Leitura concluída'
                      : 'Leitura parcial'}
              </span>
            </div>

            <DiscQuadrantSvg
              selectedProfile={analysis.primary}
              highlightedProfiles={analysis.isTie ? analysis.tiedProfiles : undefined}
              onSelectProfile={
                analysis.isTie
                  ? (clicked) => {
                      if (analysis.tiedProfiles.includes(clicked)) {
                        onSelectTieProfile(clicked);
                      }
                    }
                  : undefined
              }
              isDark={isDark}
              markerPoint={analysis.marker}
            />

            {/* Live Axis Readout */}
            {analysis.count > 0 && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                <span>
                  Ritmo: Ativo {analysis.axes.ativoPct}% · Reflexivo {analysis.axes.reflexivoPct}%
                </span>
                <span>
                  Foco: Tarefas {analysis.axes.tarefasPct}% · Pessoas {analysis.axes.pessoasPct}%
                </span>
              </div>
            )}

            <div className="my-5 h-px w-full bg-[#E4E6EC] dark:bg-[#242933]" />

            {analysis.count === 0 || !primaryProfile ? (
              <div className="space-y-3 text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                <p>
                  Cada sinal marcado posiciona o marcador no quadrante e revela o estilo predominante de funcionamento:
                </p>
                <ul className="space-y-1.5 text-xs">
                  <li>
                    <strong className="font-semibold text-[#111318] dark:text-[#E2E8F0]">
                      Ativo × Reflexivo:
                    </strong>{' '}
                    indica ritmo de resposta, velocidade de transição e tempo de processamento.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#111318] dark:text-[#E2E8F0]">
                      Tarefas × Pessoas:
                    </strong>{' '}
                    indica se a prioridade está em clareza/regras/autonomia ou em vínculo/acolhimento/estímulo.
                  </li>
                </ul>
              </div>
            ) : (
              <div aria-live="polite" className="space-y-5">
                {/* Explicit Tie Resolution Notice */}
                {analysis.isTie && (
                  <div className="rounded-xl border border-[#E2E5EC] bg-[#F8FAFC] p-3.5 dark:border-[#2B313D] dark:bg-[#1A1E27]">
                    <div className="flex items-start gap-2 text-xs text-[#333842] dark:text-[#CBD5E1]">
                      <Scale className="mt-0.5 h-4 w-4 shrink-0 text-[#525866] dark:text-[#94A3B8]" />
                      <div className="space-y-2">
                        <p className="leading-relaxed">
                          <strong className="font-semibold text-[#111318] dark:text-[#F1F5F9]">
                            Empate entre {analysis.tiedProfiles.join(' e ')}.
                          </strong>{' '}
                          {analysis.isComplete
                            ? 'Escolha qual tendência priorizar primeiro no guia e no roteiro:'
                            : 'Responda aos sinais restantes ou escolha qual tendência priorizar agora:'}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {analysis.tiedProfiles.map((tiedKey) => {
                            const tp = profiles[tiedKey];
                            const active = analysis.primary === tiedKey;
                            return (
                              <button
                                key={tiedKey}
                                type="button"
                                aria-pressed={active}
                                onClick={() => onSelectTieProfile(tiedKey)}
                                className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                                  active
                                    ? 'border-[#111318] bg-[#111318] text-white dark:border-[#F1F5F9] dark:bg-[#F1F5F9] dark:text-[#111318]'
                                    : 'border-[#D8DCE4] bg-white text-[#111318] hover:bg-[#F1F3F6] dark:border-[#313846] dark:bg-[#15181E] dark:text-[#E2E8F0] dark:hover:bg-[#232834]'
                                }`}
                              >
                                <span className="font-mono font-semibold">{tp.letra}</span>
                                <span>{tp.nomeCurto}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-1">
                  <div className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {analysis.isTie
                      ? `Tendência priorizada · ${secondaryLabel}`
                      : `Perfil predominante · ${secondaryLabel}`}
                  </div>
                  <h3 className="text-xl font-semibold text-[#111318] dark:text-[#F1F5F9]">
                    {primaryProfile.nomeCompleto}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#525866] dark:text-[#CBD5E1]">
                    {primaryProfile.comoLidar}
                  </p>
                </div>

                {analysis.hasOppositeSignals && analysis.count >= 2 && (
                  <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                    Sinais em quadrantes opostos são comuns na neurodivergência (por exemplo, buscar rotina e novidade ao mesmo tempo) — observe qual tendência domina nos momentos de cansaço.
                  </p>
                )}

                {/* Percentage Distribution */}
                <div className="space-y-2.5">
                  {DISC_ORDER.map((k) => {
                    const p = profiles[k];
                    const pct = analysis.percentages[k];
                    const votes = analysis.totals[k];
                    return (
                      <div key={k} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#111318] dark:text-[#E2E8F0]">
                            <span className={`mr-1.5 font-mono font-semibold ${p.colors.text}`}>
                              {p.letra}
                            </span>
                            {p.nomeCurto}
                          </span>
                          <span className="font-mono tabular-nums text-[#525866] dark:text-[#94A3B8]">
                            {votes}/{analysis.count} · {pct}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ECEEF2] dark:bg-[#232834]">
                          <div
                            className={`h-full rounded-full ${p.colors.barFill}`}
                            style={{
                              width: `${pct}%`,
                              transition: 'width 200ms cubic-bezier(0.16, 1, 0.3, 1)',
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Stage Priority Summary */}
                <div className="rounded-xl bg-[#F4F6F9] p-4 dark:bg-[#1C2029]">
                  <p className="text-xs font-semibold text-[#525866] dark:text-[#94A3B8]">
                    Prioridade das etapas para {primaryProfile.nomeCurto}
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2 font-mono text-xs">
                    {primaryProfile.etapas.map((et) => (
                      <div
                        key={et.codigo}
                        className="flex items-center justify-between text-[#111318] dark:text-[#E2E8F0]"
                      >
                        <span>{et.tituloCurto}</span>
                        <span
                          className={
                            et.nivelNumerico === 3
                              ? primaryProfile.colors.text
                              : 'text-[#64748B] dark:text-[#94A3B8]'
                          }
                        >
                          {et.intensidade}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Next Step Guidance */}
                <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                  {analysis.isComplete
                    ? 'Leitura pronta: clique em “Abrir guia do perfil” para ver TEA/TDAH/AuDHD e regulação, ou crie um roteiro pronto.'
                    : `Você já pode abrir o guia ou criar um roteiro com esta leitura parcial, ou marcar os ${remainingQuestions} ${remainingQuestions === 1 ? 'sinal restante' : 'sinais restantes'}.`}
                </p>

                {/* Actions */}
                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onApplyProfileToExplorer(primaryProfile.key)}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#111318] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#272B36] dark:bg-[#F1F5F9] dark:text-[#111318] dark:hover:bg-white whitespace-nowrap"
                  >
                    Abrir guia do perfil
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onCreatePlaybookForProfile(
                        primaryProfile.key,
                        buildPlaybookContextNote(),
                      )
                    }
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#D8DCE4] bg-white px-4 py-2 text-sm font-medium text-[#111318] transition-colors hover:bg-[#F1F3F6] dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#F1F5F9] dark:hover:bg-[#232834] whitespace-nowrap"
                  >
                    <FileText className="h-4 w-4" />
                    Criar roteiro
                  </button>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
