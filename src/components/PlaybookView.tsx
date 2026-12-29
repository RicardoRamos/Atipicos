import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  FileDown,
  HelpCircle,
  Lightbulb,
  Plus,
  Printer,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import {
  DISC_ORDER,
  getProfiles,
  NEURO_LENS_ORDER,
} from '../data/discSpinData';
import { getContextualSmartTip } from '../data/smartStageTips';
import {
  AudienceMode,
  BrandSettings,
  DiscKey,
  NEURO_LENS_META,
  NeuroLens,
  PlaybookQaEntry,
  SavedPlaybook,
  SpinCode,
} from '../types';
import { copyToClipboard } from '../utils/clipboard';
import { exportPlaybookToPdf } from '../utils/exportPlaybookPdf';

interface PlaybookViewProps {
  audienceMode: AudienceMode;
  neuroLens: NeuroLens;
  onSelectNeuroLens: (lens: NeuroLens) => void;
  brand: BrandSettings;
  playbooks: SavedPlaybook[];
  activePlaybookId: string;
  onSelectPlaybook: (id: string) => void;
  onCreatePlaybook: (profile?: DiscKey) => void;
  onUpdatePlaybook: (updated: SavedPlaybook) => void;
  onDeletePlaybook: (id: string) => void;
  onNotify?: (msg: string) => void;
}

export const PlaybookView: React.FC<PlaybookViewProps> = ({
  audienceMode,
  neuroLens,
  onSelectNeuroLens,
  brand,
  playbooks,
  activePlaybookId,
  onSelectPlaybook,
  onCreatePlaybook,
  onUpdatePlaybook,
  onDeletePlaybook,
  onNotify,
}) => {
  const [copiedScript, setCopiedScript] = useState(false);
  const [exportedPdf, setExportedPdf] = useState(false);
  const [openTips, setOpenTips] = useState<Partial<Record<SpinCode, boolean>>>({});
  const [copiedTipKey, setCopiedTipKey] = useState<string | null>(null);
  const [draftAnswers, setDraftAnswers] = useState<Partial<Record<SpinCode, string>>>({});

  const active =
    playbooks.find((p) => p.id === activePlaybookId) ?? playbooks[0];

  useEffect(() => {
    setCopiedScript(false);
    setExportedPdf(false);
    setOpenTips({});
    setCopiedTipKey(null);
    setDraftAnswers({});
  }, [active?.id]);

  if (!active) return null;

  const isParents = audienceMode === 'parents';
  const profiles = getProfiles(audienceMode);
  const profile = profiles[active.profile];
  const lensMeta = NEURO_LENS_META[neuroLens];
  const lensGuidance = profile.lentes[neuroLens];

  const toggleStageTip = (stageCode: SpinCode) => {
    setOpenTips((prev) => ({ ...prev, [stageCode]: !prev[stageCode] }));
  };

  const handleCopyTipPhrase = async (key: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedTipKey(key);
      window.setTimeout(() => {
        setCopiedTipKey((cur) => (cur === key ? null : cur));
      }, 1600);
    } else {
      onNotify?.('Não foi possível copiar automaticamente neste navegador.');
    }
  };

  const completedStages = (['S', 'P', 'I', 'N'] as SpinCode[]).filter(
    (code) => active.stages[code]?.checked,
  ).length;

  const handleProfileChange = (nextProfile: DiscKey) => {
    const nextData = profiles[nextProfile];
    const nextStages = { ...active.stages };
    nextData.etapas.forEach((et) => {
      nextStages[et.codigo] = {
        ...nextStages[et.codigo],
        selectedQuestions: [et.pergunta_exemplo],
      };
    });
    onUpdatePlaybook({
      ...active,
      profile: nextProfile,
      updatedAt: new Date().toISOString(),
      stages: nextStages,
    });
  };

  const toggleQuestion = (stageCode: SpinCode, question: string) => {
    const current = active.stages[stageCode];
    const exists = current.selectedQuestions.includes(question);
    const updatedList = exists
      ? current.selectedQuestions.filter((q) => q !== question)
      : [...current.selectedQuestions, question];

    onUpdatePlaybook({
      ...active,
      updatedAt: new Date().toISOString(),
      stages: {
        ...active.stages,
        [stageCode]: {
          ...current,
          selectedQuestions: updatedList,
        },
      },
    });
  };

  const updateStageField = (
    stageCode: SpinCode,
    patch: Partial<SavedPlaybook['stages'][SpinCode]>,
  ) => {
    onUpdatePlaybook({
      ...active,
      updatedAt: new Date().toISOString(),
      stages: {
        ...active.stages,
        [stageCode]: {
          ...active.stages[stageCode],
          ...patch,
        },
      },
    });
  };

  const handleAddCustomQaEntry = (stageCode: SpinCode) => {
    const current = active.stages[stageCode];
    const questionText = current.customQuestion.trim();
    const answerText = (draftAnswers[stageCode] ?? '').trim();

    if (!questionText && !answerText) {
      onNotify?.('Digite uma fala/combinado ou observação antes de acrescentar.');
      return;
    }

    const newEntry: PlaybookQaEntry = {
      id: `qa-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      question: questionText,
      answer: answerText,
    };

    const existingEntries = current.customEntries ?? [];
    updateStageField(stageCode, {
      customQuestion: '',
      customEntries: [...existingEntries, newEntry],
    });
    setDraftAnswers((prev) => ({ ...prev, [stageCode]: '' }));
    onNotify?.(`Registro acrescentado à etapa ${stageCode}.`);
  };

  const handleUpdateCustomQaEntry = (
    stageCode: SpinCode,
    entryId: string,
    patch: Partial<Pick<PlaybookQaEntry, 'question' | 'answer'>>,
  ) => {
    const current = active.stages[stageCode];
    const updatedEntries = (current.customEntries ?? []).map((entry) =>
      entry.id === entryId ? { ...entry, ...patch } : entry,
    );
    updateStageField(stageCode, { customEntries: updatedEntries });
  };

  const handleRemoveCustomQaEntry = (stageCode: SpinCode, entryId: string) => {
    const current = active.stages[stageCode];
    const updatedEntries = (current.customEntries ?? []).filter(
      (entry) => entry.id !== entryId,
    );
    updateStageField(stageCode, { customEntries: updatedEntries });
  };

  const buildPlainTextScript = (): string => {
    const headerDoc = isParents
      ? `PLANO DE DIRECIONAMENTO E COMBINADOS — ${brand.brandName.toUpperCase()}`
      : `ROTEIRO DE AUTOCONHECIMENTO E REGULAÇÃO — ${brand.brandName.toUpperCase()}`;

    const lines: string[] = [
      headerDoc,
      `${isParents ? 'Pessoa / Filho(a)' : 'Foco / Plano'}: ${active.clientName || 'Sem nome'}`,
      `Ambiente / Contexto: ${active.company || 'Não informado'}`,
      `Perfil comportamental: ${profile.nomeCompleto} (${profile.eixo})`,
      `Lente de apoio: ${lensMeta.label} — ${lensGuidance.focoPrincipal}`,
      `Ritmo recomendado: ${profile.ritmo_geral}`,
      `Como direcionar: ${profile.comoLidar}`,
      ``,
      `SINAIS DE SOBRECARGA E REGULAÇÃO:`,
      ...profile.sobrecarga.comoRegularNaHora.map((r) => `  - ${r}`),
      `Evitar na sobrecarga: ${profile.sobrecarga.oQueEvitarNaCrise}`,
      ``,
      `--------------------------------------------------`,
    ];

    profile.etapas.forEach((et) => {
      const st = active.stages[et.codigo];
      const customEntries = st.customEntries ?? [];
      lines.push(``);
      lines.push(
        `[${st.checked ? 'X' : ' '}] ${et.etapa} — Prioridade: ${et.intensidade}`,
      );
      lines.push(`Objetivo: ${et.objetivo}`);
      lines.push(`Evitar: ${et.evitar}`);
      lines.push(`Falas / perguntas selecionadas:`);
      const combinedQuestions = [
        ...st.selectedQuestions,
        ...(st.customQuestion.trim() ? [st.customQuestion.trim()] : []),
      ];
      if (combinedQuestions.length > 0) {
        combinedQuestions.forEach((q) => lines.push(`  - "${q}"`));
      } else if (customEntries.length === 0) {
        lines.push(`  - (Nenhum item selecionado)`);
      }
      if (customEntries.length > 0) {
        lines.push(`Combinados e observações registradas:`);
        customEntries.forEach((entry) => {
          if (entry.question.trim()) {
            lines.push(`  - Fala/Pergunta: "${entry.question.trim()}"`);
          }
          if (entry.answer.trim()) {
            lines.push(`    Resposta/Reação: ${entry.answer.trim()}`);
          }
        });
      }
      if (st.notes.trim()) {
        lines.push(`Anotações da etapa: ${st.notes.trim()}`);
      }
    });

    return lines.join('\n');
  };

  const handleCopyScript = async () => {
    const ok = await copyToClipboard(buildPlainTextScript());
    if (ok) {
      setCopiedScript(true);
      window.setTimeout(() => setCopiedScript(false), 1800);
    } else {
      onNotify?.('Não foi possível copiar automaticamente neste navegador.');
    }
  };

  const handleDownloadScript = () => {
    const content = buildPlainTextScript();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const normalized = (active.clientName || 'plano-direcionamento')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    const safeName = normalized || 'plano-direcionamento';
    link.href = url;
    link.download = `${safeName}-${active.profile}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportPdf = () => {
    try {
      const filename = exportPlaybookToPdf(active, brand, audienceMode, neuroLens);
      setExportedPdf(true);
      onNotify?.(`PDF exportado: ${filename}`);
      window.setTimeout(() => setExportedPdf(false), 1800);
    } catch {
      onNotify?.('Não foi possível gerar o arquivo PDF.');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#111318] dark:text-[#F1F5F9] sm:text-3xl [text-wrap:balance]">
            {isParents
              ? 'Roteiro de Direcionamento e Combinados'
              : 'Meu Roteiro de Direcionamento e Regulação'}
          </h1>
          <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
            {isParents
              ? 'Monte planos práticos para casa, escola ou rotina, consulte trocas gentis de linguagem e exporte em PDF para compartilhar com familiares ou rede de apoio.'
              : 'Organize estratégias adaptadas ao seu perfil, registre combinados que funcionam na sua rotina e tenha um guia claro de regulação sempre à mão.'}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportPdf}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-[#111318] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#272B36] dark:bg-[#F1F5F9] dark:text-[#111318] dark:hover:bg-white whitespace-nowrap shrink-0"
          >
            {exportedPdf ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#34D399] dark:text-[#0E8A58]" />
                PDF exportado
              </>
            ) : (
              <>
                <FileDown className="h-3.5 w-3.5" />
                Exportar PDF
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleCopyScript}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#D8DCE4] bg-white px-3.5 py-2 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F1F3F6] dark:border-[#2E3442] dark:bg-[#15181E] dark:text-[#F1F5F9] dark:hover:bg-[#1E232E] whitespace-nowrap shrink-0"
          >
            {copiedScript ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#0E8A58] dark:text-[#34D399]" />
                Roteiro copiado
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copiar roteiro
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleDownloadScript}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#D8DCE4] bg-white px-3.5 py-2 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F1F3F6] dark:border-[#2E3442] dark:bg-[#15181E] dark:text-[#F1F5F9] dark:hover:bg-[#1E232E] whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            Exportar .txt
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#D8DCE4] bg-white px-3.5 py-2 text-xs font-medium text-[#111318] transition-colors hover:bg-[#F1F3F6] dark:border-[#2E3442] dark:bg-[#15181E] dark:text-[#F1F5F9] dark:hover:bg-[#1E232E] whitespace-nowrap shrink-0"
          >
            <Printer className="h-3.5 w-3.5" />
            Imprimir
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Saved Playbooks & Regulation Sidebar */}
        <aside className="no-print space-y-5 lg:col-span-4">
          <div className="rounded-2xl border border-[#E4E6EC] bg-white p-5 dark:border-[#242933] dark:bg-[#15181E]">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#111318] dark:text-[#F1F5F9]">
                Roteiros salvos ({playbooks.length})
              </h2>
              <button
                type="button"
                onClick={() => onCreatePlaybook()}
                className="inline-flex items-center gap-1 rounded-lg bg-[#111318] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#272B36] dark:bg-[#F1F5F9] dark:text-[#111318] dark:hover:bg-white whitespace-nowrap shrink-0"
              >
                <Plus className="h-3.5 w-3.5" />
                Novo
              </button>
            </div>

            <ul className="space-y-1.5">
              {playbooks.map((pb) => {
                const pbProfile = profiles[pb.profile];
                const isCurrent = pb.id === active.id;
                const doneCount = (['S', 'P', 'I', 'N'] as SpinCode[]).filter(
                  (c) => pb.stages[c]?.checked,
                ).length;

                return (
                  <li key={pb.id} className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onSelectPlaybook(pb.id)}
                      className={`flex min-w-0 flex-1 items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-colors ${
                        isCurrent
                          ? 'bg-[#F1F4F9] text-[#111318] dark:bg-[#1F2532] dark:text-white'
                          : 'text-[#525866] hover:bg-[#F8FAFC] hover:text-[#111318] dark:text-[#9CA3AF] dark:hover:bg-[#1B1F29] dark:hover:text-white'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium">
                          {pb.clientName || 'Novo roteiro'}
                        </div>
                        <div className="mt-0.5 truncate font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                          <span className={`font-semibold ${pbProfile.colors.text}`}>
                            {pbProfile.letra}
                          </span>
                          {' · '}
                          {pb.company || pbProfile.nomeCurto}
                          {' · '}
                          <span className="tabular-nums">{doneCount}/4</span>
                        </div>
                      </div>
                    </button>
                    {playbooks.length > 1 && (
                      <button
                        type="button"
                        aria-label={`Excluir roteiro ${pb.clientName || 'sem nome'}`}
                        onClick={() => onDeletePlaybook(pb.id)}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#94A3B8] transition-colors hover:bg-[#FDF2F2] hover:text-[#DC2626] dark:hover:bg-[#2A1618] dark:hover:text-[#FCA5A5]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Behavioral Briefing Card for Active Profile + NeuroLens */}
          <div className="rounded-2xl border border-[#E4E6EC] bg-white p-5 dark:border-[#242933] dark:bg-[#15181E]">
            <div className="space-y-3">
              <div className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                Lembrete · {profile.eixo} · {lensMeta.shortLabel}
              </div>
              <h3 className="text-base font-semibold text-[#111318] dark:text-[#F1F5F9]">
                {profile.nomeCompleto}
              </h3>
              <p className="text-sm leading-relaxed text-[#333842] dark:text-[#CBD5E1]">
                {profile.comoLidar}
              </p>
              <div className="h-px bg-[#E4E6EC] dark:bg-[#242933]" />
              <div className="space-y-1 text-xs text-[#525866] dark:text-[#94A3B8]">
                <div>
                  <strong className="font-semibold text-[#111318] dark:text-[#E2E8F0]">
                    Foco ({lensMeta.label}):
                  </strong>{' '}
                  {lensGuidance.focoPrincipal}
                </div>
                <div>
                  <strong className="font-semibold text-[#111318] dark:text-[#E2E8F0]">
                    Atenção:
                  </strong>{' '}
                  {lensGuidance.cuidadoEspecifico}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Overload & Regulation Card */}
          <div className="rounded-2xl border border-[#E4E6EC] bg-white p-5 dark:border-[#242933] dark:bg-[#15181E]">
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                <ShieldAlert className="h-4 w-4 text-[#B47610] dark:text-[#FBBF24]" />
                <span>Guia rápido de regulação</span>
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[#111318] dark:text-[#F1F5F9]">
                  Sinais antes da sobrecarga
                </div>
                <ul className="space-y-1 text-xs leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                  {profile.sobrecarga.sinaisDeAlerta.map((s) => (
                    <li key={s}>· {s}</li>
                  ))}
                </ul>
              </div>
              <div className="h-px bg-[#E4E6EC] dark:bg-[#242933]" />
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[#0E8A58] dark:text-[#34D399]">
                  Como regular na hora
                </div>
                <ul className="space-y-1 text-xs leading-relaxed text-[#333842] dark:text-[#CBD5E1]">
                  {profile.sobrecarga.comoRegularNaHora.map((r, i) => (
                    <li key={r}>
                      {i + 1}. {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Playbook Editor */}
        <div className="space-y-6 lg:col-span-8">
          {/* Context Metadata, Profile & NeuroLens Selector */}
          <section className="rounded-2xl border border-[#E4E6EC] bg-white p-6 dark:border-[#242933] dark:bg-[#15181E]">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="space-y-1.5">
                <span className="block text-xs font-medium text-[#525866] dark:text-[#94A3B8]">
                  {isParents ? 'Nome da pessoa / filho(a)' : 'Título do meu plano / foco'}
                </span>
                <input
                  type="text"
                  value={active.clientName}
                  placeholder={isParents ? 'Ex.: Lucas (9 anos)' : 'Ex.: Rotina da semana'}
                  onChange={(e) =>
                    onUpdatePlaybook({
                      ...active,
                      clientName: e.target.value,
                      updatedAt: new Date().toISOString(),
                    })
                  }
                  className="w-full rounded-xl border border-[#D8DCE4] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#111318] outline-none transition-colors focus:border-[#111318] focus:bg-white dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#F1F5F9] dark:focus:border-[#94A3B8] dark:focus:bg-[#222836]"
                />
              </label>

              <label className="space-y-1.5">
                <span className="block text-xs font-medium text-[#525866] dark:text-[#94A3B8]">
                  Ambiente / contexto
                </span>
                <input
                  type="text"
                  value={active.company}
                  placeholder={
                    isParents
                      ? 'Ex.: Rotina de casa · Lição escolar'
                      : 'Ex.: Trabalho remoto · Estudos'
                  }
                  onChange={(e) =>
                    onUpdatePlaybook({
                      ...active,
                      company: e.target.value,
                      updatedAt: new Date().toISOString(),
                    })
                  }
                  className="w-full rounded-xl border border-[#D8DCE4] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#111318] outline-none transition-colors focus:border-[#111318] focus:bg-white dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#F1F5F9] dark:focus:border-[#94A3B8] dark:focus:bg-[#222836]"
                />
              </label>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="space-y-2">
                <span className="block text-xs font-medium text-[#525866] dark:text-[#94A3B8]">
                  Perfil comportamental
                </span>
                <div
                  role="radiogroup"
                  aria-label="Selecionar perfil comportamental do roteiro"
                  className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#ECEEF2] p-1 dark:bg-[#1B1F28]"
                >
                  {DISC_ORDER.map((k) => {
                    const p = profiles[k];
                    const selected = k === active.profile;
                    return (
                      <button
                        key={k}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => handleProfileChange(k)}
                        className={`flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                          selected
                            ? 'bg-white text-[#111318] shadow-xs dark:bg-[#272D3B] dark:text-white'
                            : 'text-[#525866] hover:text-[#111318] dark:text-[#94A3B8] dark:hover:text-white'
                        }`}
                      >
                        <span className={`font-mono font-semibold ${p.colors.text}`}>
                          {p.letra}
                        </span>
                        <span>{p.nomeCurto}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-medium text-[#525866] dark:text-[#94A3B8]">
                  Lente de apoio (TEA · TDAH · AuDHD)
                </span>
                <div
                  role="radiogroup"
                  aria-label="Selecionar lente de apoio neurodivergente"
                  className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#ECEEF2] p-1 dark:bg-[#1B1F28]"
                >
                  {NEURO_LENS_ORDER.map((lensKey) => {
                    const lm = NEURO_LENS_META[lensKey];
                    const selected = lensKey === neuroLens;
                    return (
                      <button
                        key={lensKey}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => onSelectNeuroLens(lensKey)}
                        className={`flex min-h-[36px] items-center justify-center rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                          selected
                            ? 'bg-white text-[#111318] shadow-xs dark:bg-[#272D3B] dark:text-white'
                            : 'text-[#525866] hover:text-[#111318] dark:text-[#94A3B8] dark:hover:text-white'
                        }`}
                      >
                        {lm.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="mt-6 space-y-2 border-t border-[#E4E6EC] pt-5 dark:border-[#242933]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#525866] dark:text-[#94A3B8]">
                  Progresso das 4 etapas do roteiro
                </span>
                <span className="font-mono tabular-nums text-[#111318] dark:text-[#F1F5F9]">
                  {completedStages} de 4 etapas concluídas
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ECEEF2] dark:bg-[#232834]">
                <div
                  className={`h-full rounded-full ${profile.colors.barFill}`}
                  style={{
                    width: `${(completedStages / 4) * 100}%`,
                    transition: 'width 200ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
              </div>
            </div>
          </section>

          {/* 4 Guidance Stage Cards */}
          {profile.etapas.map((etapa) => {
            const stageState = active.stages[etapa.codigo];
            const libraryQuestions = [
              etapa.pergunta_exemplo,
              ...etapa.perguntas_extras,
            ];
            const extraAddedQuestions = stageState.selectedQuestions.filter(
              (q) => !libraryQuestions.includes(q),
            );
            const displayedQuestions = [...libraryQuestions, ...extraAddedQuestions];
            const customEntries = stageState.customEntries ?? [];
            const draftAnswer = draftAnswers[etapa.codigo] ?? '';
            const canAddQa =
              stageState.customQuestion.trim().length > 0 ||
              draftAnswer.trim().length > 0;
            const isTipOpen = Boolean(openTips[etapa.codigo]);
            const smartTip = isTipOpen
              ? getContextualSmartTip({
                  audienceMode,
                  neuroLens,
                  profileKey: active.profile,
                  stageCode: etapa.codigo,
                  personName: active.clientName,
                  contextLabel: active.company,
                  selectedQuestionsCount:
                    stageState.selectedQuestions.length + customEntries.length,
                  hasCustomQuestion: stageState.customQuestion.trim().length > 0,
                })
              : null;
            const tipPanelId = `smart-tip-${active.id}-${etapa.codigo}`;

            return (
              <section
                key={etapa.codigo}
                className="rounded-2xl border border-[#E4E6EC] bg-white p-6 dark:border-[#242933] dark:bg-[#15181E]"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={stageState.checked}
                      onChange={(e) =>
                        updateStageField(etapa.codigo, {
                          checked: e.target.checked,
                        })
                      }
                      className="mt-1 h-4 w-4 rounded border-[#CBD5E1] accent-[#111318] dark:accent-[#F1F5F9]"
                    />
                    <div>
                      <h3
                        className={`text-base font-semibold transition-colors ${
                          stageState.checked
                            ? 'text-[#64748B] line-through dark:text-[#64748B]'
                            : 'text-[#111318] dark:text-[#F1F5F9]'
                        }`}
                      >
                        {etapa.etapa}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#525866] dark:text-[#9CA3AF]">
                        {etapa.objetivo}
                      </p>
                    </div>
                  </label>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <div className="flex items-center gap-2 font-mono text-xs text-[#525866] dark:text-[#94A3B8]">
                      <span>Prioridade: {etapa.intensidade}</span>
                      <span className="flex items-center gap-0.5" aria-hidden="true">
                        {[1, 2, 3].map((lvl) => (
                          <span
                            key={lvl}
                            className={`h-1.5 w-3 rounded-xs ${
                              lvl <= etapa.nivelNumerico
                                ? profile.colors.barFill
                                : 'bg-[#E2E5EC] dark:bg-[#2B313D]'
                            }`}
                          />
                        ))}
                      </span>
                    </div>

                    <button
                      type="button"
                      aria-expanded={isTipOpen}
                      aria-controls={tipPanelId}
                      onClick={() => toggleStageTip(etapa.codigo)}
                      className={`no-print inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isTipOpen
                          ? 'border-[#111318] bg-[#111318] text-white dark:border-[#F1F5F9] dark:bg-[#F1F5F9] dark:text-[#111318]'
                          : 'border-[#D8DCE4] bg-white text-[#111318] hover:bg-[#F4F6FA] dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#E2E8F0] dark:hover:bg-[#232834]'
                      }`}
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                      Dicas inteligentes
                    </button>
                  </div>
                </div>

                {/* Collapsible Smart Tips Panel */}
                {isTipOpen && smartTip && (
                  <div
                    id={tipPanelId}
                    role="region"
                    aria-label={`Dicas inteligentes para ${profile.nomeCompleto} na etapa ${etapa.etapa}`}
                    className="no-print mt-4 rounded-xl border border-[#DCE1EA] bg-[#F7F9FC] p-4 dark:border-[#2B3344] dark:bg-[#1A202C]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Lightbulb className={`h-4 w-4 shrink-0 ${profile.colors.text}`} />
                        <span className="text-xs font-semibold text-[#111318] dark:text-[#F1F5F9]">
                          Dicas Inteligentes · {profile.nomeCurto} ({profile.letra}) · {lensMeta.shortLabel}
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label="Fechar dicas inteligentes"
                        onClick={() => toggleStageTip(etapa.codigo)}
                        className="rounded-md p-1 text-[#64748B] transition-colors hover:bg-black/5 hover:text-[#111318] dark:text-[#94A3B8] dark:hover:bg-white/10 dark:hover:text-white"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {smartTip.alertaContexto && (
                      <p className="mt-2.5 rounded-lg border border-[#E4E6EC] bg-white px-3 py-2 text-xs leading-relaxed text-[#333842] dark:border-[#2A3140] dark:bg-[#151922] dark:text-[#E2E8F0]">
                        <strong className={`font-semibold ${profile.colors.text}`}>
                          Direcionamento contextual:{' '}
                        </strong>
                        {smartTip.alertaContexto}
                      </p>
                    )}

                    <div className="mt-3 space-y-3.5 text-xs">
                      <div>
                        <span className="font-semibold text-[#525866] dark:text-[#94A3B8]">
                          Tom e ritmo recomendados:
                        </span>{' '}
                        <span className="leading-relaxed text-[#111318] dark:text-[#E2E8F0]">
                          {smartTip.tomDeVoz}
                        </span>
                      </div>

                      {/* Language Adaptation: Instead of -> Prefer */}
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <div className="rounded-lg border border-[#E4E6EC] bg-white/80 p-3 dark:border-[#2A3140] dark:bg-[#151922]/80">
                          <div className="font-mono text-[11px] font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                            {isParents ? 'Em vez de dizer' : 'Em vez de pensar / dizer'}
                          </div>
                          <p className="mt-1 italic leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                            “{smartTip.trocaDeLinguagem.evitarFrase}”
                          </p>
                        </div>

                        <div className="flex flex-col justify-between gap-2 rounded-lg border border-[#D8DCE4] bg-white p-3 dark:border-[#333C4F] dark:bg-[#151922]">
                          <div>
                            <div className={`font-mono text-[11px] font-semibold ${profile.colors.text}`}>
                              Experimente dizer ({profile.letra})
                            </div>
                            <p className="mt-1 italic leading-relaxed text-[#111318] dark:text-[#F1F5F9]">
                              “{smartTip.trocaDeLinguagem.usarFrase}”
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-3 pt-0.5">
                            <button
                              type="button"
                              onClick={() => {
                                updateStageField(etapa.codigo, {
                                  customQuestion: smartTip.trocaDeLinguagem.usarFrase,
                                });
                                onNotify?.(`Frase aplicada na etapa ${etapa.codigo}.`);
                              }}
                              className="text-[11px] font-medium text-[#111318] underline decoration-[#94A3B8]/60 underline-offset-4 transition-colors hover:decoration-[#111318] dark:text-[#E2E8F0] dark:hover:text-white"
                            >
                              Usar no campo personalizado
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyTipPhrase(
                                  `${etapa.codigo}-usar`,
                                  smartTip.trocaDeLinguagem.usarFrase,
                                )
                              }
                              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#525866] transition-colors hover:text-[#111318] dark:text-[#94A3B8] dark:hover:text-white"
                            >
                              {copiedTipKey === `${etapa.codigo}-usar` ? (
                                <>
                                  <Check className="h-3 w-3 text-[#0E8A58] dark:text-[#34D399]" />
                                  Copiada
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  Copiar
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Suggested Transition Bridge */}
                      <div className="flex flex-col justify-between gap-2 rounded-lg border border-[#E4E6EC] bg-white/80 p-3 dark:border-[#2A3140] dark:bg-[#151922]/80 sm:flex-row sm:items-center">
                        <div className="space-y-0.5">
                          <div className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                            Ponte sugerida para iniciar esta etapa
                          </div>
                          <p className="italic leading-relaxed text-[#111318] dark:text-[#E2E8F0]">
                            “{smartTip.aberturaSugerida}”
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyTipPhrase(
                              `${etapa.codigo}-abertura`,
                              smartTip.aberturaSugerida,
                            )
                          }
                          className="inline-flex min-h-[30px] items-center gap-1.5 self-start rounded-md border border-[#D8DCE4] bg-white px-2.5 py-1 text-[11px] font-medium text-[#111318] transition-colors hover:bg-[#F1F3F6] dark:border-[#313846] dark:bg-[#1B1F28] dark:text-[#E2E8F0] dark:hover:bg-[#232834] whitespace-nowrap shrink-0 sm:self-center"
                        >
                          {copiedTipKey === `${etapa.codigo}-abertura` ? (
                            <>
                              <Check className="h-3 w-3 text-[#0E8A58] dark:text-[#34D399]" />
                              Copiada
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copiar ponte
                            </>
                          )}
                        </button>
                      </div>

                      {/* Keywords + Live Cue */}
                      <div className="flex flex-col gap-1.5 border-t border-[#E4E6EC] pt-2.5 text-xs text-[#525866] dark:border-[#2A3140] dark:text-[#94A3B8]">
                        <div>
                          <strong className="font-semibold text-[#111318] dark:text-[#E2E8F0]">
                            Palavras-âncora que acolhem:{' '}
                          </strong>
                          <span className="font-mono text-[11.5px] text-[#333842] dark:text-[#CBD5E1]">
                            {smartTip.palavrasChave.join(' · ')}
                          </span>
                        </div>
                        <div>
                          <strong className="font-semibold text-[#111318] dark:text-[#E2E8F0]">
                            Sinal de pausa / ajuste:{' '}
                          </strong>
                          <span>{smartTip.sinalDeAjuste}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Curated Questions / Prompts Picker */}
                <div className="mt-5 space-y-2">
                  <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    {isParents
                      ? 'Selecione as falas e perguntas para usar neste momento'
                      : 'Selecione as perguntas de orientação para este plano'}
                  </p>
                  <div className="space-y-2">
                    {displayedQuestions.map((qText) => {
                      const picked = stageState.selectedQuestions.includes(qText);
                      const isImported = !libraryQuestions.includes(qText);
                      return (
                        <button
                          key={qText}
                          type="button"
                          aria-pressed={picked}
                          onClick={() => toggleQuestion(etapa.codigo, qText)}
                          className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                            picked
                              ? 'border-[#111318] bg-[#F4F6FA] text-[#111318] dark:border-[#94A3B8] dark:bg-[#1E2430] dark:text-white'
                              : 'border-[#E4E6EC] text-[#525866] hover:border-[#CBD5E1] dark:border-[#242933] dark:text-[#9CA3AF] dark:hover:border-[#374151]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                              picked
                                ? 'border-[#111318] bg-[#111318] text-white dark:border-[#F1F5F9] dark:bg-[#F1F5F9] dark:text-[#111318]'
                                : 'border-[#CBD5E1] dark:border-[#475569]'
                            }`}
                          >
                            {picked && <Check className="h-3 w-3" />}
                          </span>
                          <span className="flex-1 italic leading-relaxed">
                            “{qText}”
                            {isImported && (
                              <span className="ml-2 font-mono text-[11px] not-italic text-[#64748B] dark:text-[#94A3B8]">
                                · adicionada do guia
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Q&A / Agreement Composer */}
                <div className="mt-5 space-y-4 border-t border-[#E4E6EC] pt-4 dark:border-[#242933]">
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-[#111318] dark:text-[#F1F5F9]">
                        Acrescentar fala, combinado ou observação
                      </span>
                      {customEntries.length > 0 && (
                        <span className="font-mono text-[11px] tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                          {customEntries.length}{' '}
                          {customEntries.length === 1 ? 'registrado' : 'registrados'}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <label className="space-y-1.5">
                        <span className="block text-xs font-medium text-[#525866] dark:text-[#94A3B8]">
                          Fala, pergunta ou combinado personalizado
                        </span>
                        <input
                          type="text"
                          value={stageState.customQuestion}
                          placeholder={
                            isParents
                              ? 'Ex.: Usar timer visual de 5 min antes do banho'
                              : 'Ex.: Fazer pausa de 10 min sem telas após reunião'
                          }
                          onChange={(e) =>
                            updateStageField(etapa.codigo, {
                              customQuestion: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-[#D8DCE4] bg-[#FAFBFD] px-3.5 py-2 text-sm text-[#111318] outline-none transition-colors focus:border-[#111318] focus:bg-white dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#F1F5F9] dark:focus:border-[#94A3B8] dark:focus:bg-[#222836]"
                        />
                      </label>

                      <label className="space-y-1.5">
                        <span className="block text-xs font-medium text-[#525866] dark:text-[#94A3B8]">
                          {isParents ? 'Como reagiu / resultado (opcional)' : 'Como funcionou na prática (opcional)'}
                        </span>
                        <input
                          type="text"
                          value={draftAnswer}
                          placeholder="Registre o que funcionou ou o que ajustar..."
                          onChange={(e) =>
                            setDraftAnswers((prev) => ({
                              ...prev,
                              [etapa.codigo]: e.target.value,
                            }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && canAddQa) {
                              e.preventDefault();
                              handleAddCustomQaEntry(etapa.codigo);
                            }
                          }}
                          className="w-full rounded-xl border border-[#D8DCE4] bg-[#FAFBFD] px-3.5 py-2 text-sm text-[#111318] outline-none transition-colors focus:border-[#111318] focus:bg-white dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#F1F5F9] dark:focus:border-[#94A3B8] dark:focus:bg-[#222836]"
                        />
                      </label>
                    </div>

                    <div className="no-print flex items-center justify-end">
                      <button
                        type="button"
                        disabled={!canAddQa}
                        onClick={() => handleAddCustomQaEntry(etapa.codigo)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#111318] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#272B36] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#F1F5F9] dark:text-[#111318] dark:hover:bg-white whitespace-nowrap"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Acrescentar registro
                      </button>
                    </div>
                  </div>

                  {/* Saved Q&A Entries List */}
                  {customEntries.length > 0 && (
                    <ul className="space-y-2.5">
                      {customEntries.map((entry, entryIdx) => (
                        <li
                          key={entry.id}
                          className="rounded-xl border border-[#E4E6EC] bg-[#F8FAFC] p-3.5 dark:border-[#262C38] dark:bg-[#1A1F29]"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 flex-1 space-y-2">
                              <div className="space-y-1">
                                <span className="font-mono text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                                  Combinado / Fala #{entryIdx + 1}
                                </span>
                                <input
                                  type="text"
                                  aria-label={`Editar fala personalizada ${entryIdx + 1}`}
                                  value={entry.question}
                                  placeholder="Fala ou combinado..."
                                  onChange={(e) =>
                                    handleUpdateCustomQaEntry(etapa.codigo, entry.id, {
                                      question: e.target.value,
                                    })
                                  }
                                  className="w-full rounded-lg border border-transparent bg-transparent px-2 py-1 text-sm font-medium italic text-[#111318] outline-none transition-colors hover:border-[#D8DCE4] focus:border-[#111318] focus:bg-white dark:text-[#F1F5F9] dark:hover:border-[#2E3442] dark:focus:border-[#94A3B8] dark:focus:bg-[#222836]"
                                />
                              </div>

                              <div className="space-y-1">
                                <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                                  Observação / resposta
                                </span>
                                <textarea
                                  rows={2}
                                  aria-label={`Editar observação ${entryIdx + 1}`}
                                  value={entry.answer}
                                  placeholder="Anote como funcionou na prática..."
                                  onChange={(e) =>
                                    handleUpdateCustomQaEntry(etapa.codigo, entry.id, {
                                      answer: e.target.value,
                                    })
                                  }
                                  className="w-full resize-y rounded-lg border border-[#DCE1EA] bg-white px-2.5 py-1.5 text-sm text-[#111318] outline-none transition-colors focus:border-[#111318] focus:bg-white dark:border-[#2E3442] dark:bg-[#15181E] dark:text-[#F1F5F9] dark:focus:border-[#94A3B8] dark:focus:bg-[#222836]"
                                />
                              </div>
                            </div>

                            <button
                              type="button"
                              aria-label={`Remover registro ${entryIdx + 1}`}
                              onClick={() =>
                                handleRemoveCustomQaEntry(etapa.codigo, entry.id)
                              }
                              className="no-print flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#94A3B8] transition-colors hover:bg-[#FDF2F2] hover:text-[#DC2626] dark:hover:bg-[#2A1618] dark:hover:text-[#FCA5A5]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* General Stage Notes */}
                  <label className="block space-y-1.5">
                    <span className="block text-xs font-medium text-[#525866] dark:text-[#94A3B8]">
                      Anotações gerais desta etapa
                    </span>
                    <textarea
                      rows={2}
                      value={stageState.notes}
                      placeholder="Registre gatilhos sensoriais, horários que funcionam melhor ou observações para escola/terapeuta..."
                      onChange={(e) =>
                        updateStageField(etapa.codigo, { notes: e.target.value })
                      }
                      className="w-full resize-y rounded-xl border border-[#D8DCE4] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#111318] outline-none transition-colors focus:border-[#111318] focus:bg-white dark:border-[#2E3442] dark:bg-[#1B1F28] dark:text-[#F1F5F9] dark:focus:border-[#94A3B8] dark:focus:bg-[#222836]"
                    />
                  </label>

                  {/* Stage Pitfall Reminder */}
                  <div className="flex items-start gap-2 rounded-xl bg-[#FDF2F2] px-3.5 py-2.5 text-xs text-[#3F1518] dark:bg-[#2A1618] dark:text-[#FDE8E8]">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B91C1C] dark:text-[#FCA5A5]" />
                    <span>
                      <strong className="font-semibold text-[#B91C1C] dark:text-[#FCA5A5]">
                        Evitar:{' '}
                      </strong>
                      {etapa.evitar}
                    </span>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
