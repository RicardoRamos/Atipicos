import React, { useState } from 'react';
import { ArrowUpRight, AlertTriangle } from 'lucide-react';
import { DISC_ORDER, getProfiles, getSpinMeta } from '../data/discSpinData';
import { AudienceMode, DiscKey, SpinCode } from '../types';

interface MatrixViewProps {
  audienceMode: AudienceMode;
  selectedProfile: DiscKey;
  onInspectProfile: (profile: DiscKey, stageIdx?: number) => void;
}

const STAGE_ORDER: SpinCode[] = ['S', 'P', 'I', 'N'];

export const MatrixView: React.FC<MatrixViewProps> = ({
  audienceMode,
  selectedProfile,
  onInspectProfile,
}) => {
  const [selectedStage, setSelectedStage] = useState<SpinCode>('P');
  const stageIdxMap: Record<SpinCode, number> = { S: 0, P: 1, I: 2, N: 3 };
  const currentStageIdx = stageIdxMap[selectedStage];

  const profiles = getProfiles(audienceMode);
  const stageMeta = getSpinMeta(audienceMode);
  const isParents = audienceMode === 'parents';

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-[#111318] dark:text-[#F1F5F9] sm:text-3xl [text-wrap:balance]">
          Matriz Comparativa de Perfis e Etapas
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
          {isParents
            ? 'Compare lado a lado onde concentrar energia em cada etapa de acolhimento e combinado conforme o perfil comportamental da pessoa.'
            : 'Compare lado a lado qual etapa exige mais cuidado no seu autocuidado e organização conforme o seu perfil comportamental.'}
        </p>
      </section>

      {/* Priority Overview Table */}
      <section
        aria-label="Tabela comparativa de prioridades por perfil comportamental"
        className="overflow-hidden rounded-2xl border border-[#E4E6EC] bg-white dark:border-[#242933] dark:bg-[#15181E]"
      >
        <div className="border-b border-[#E4E6EC] px-6 py-4 dark:border-[#242933]">
          <h2 className="text-base font-semibold text-[#111318] dark:text-[#F1F5F9]">
            Mapa de Prioridade por Etapa
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E4E6EC] bg-[#F8FAFC] text-xs font-semibold text-[#525866] dark:border-[#242933] dark:bg-[#191D26] dark:text-[#94A3B8]">
                <th className="px-6 py-3.5">Perfil Comportamental</th>
                <th className="px-4 py-3.5">Ritmo e Eixo</th>
                {STAGE_ORDER.map((code) => (
                  <th key={code} className="px-4 py-3.5">
                    {stageMeta[code].shortTitle}
                  </th>
                ))}
                <th className="px-6 py-3.5 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E6EC] text-sm dark:divide-[#242933]">
              {DISC_ORDER.map((key) => {
                const profile = profiles[key];
                const isSelected = key === selectedProfile;
                return (
                  <tr
                    key={key}
                    className={`transition-colors hover:bg-[#F8FAFC] dark:hover:bg-[#1A1E27] ${
                      isSelected ? 'bg-[#F4F7FB] dark:bg-[#1A202C]/70' : ''
                    }`}
                  >
                    <td className="px-6 py-4 align-middle">
                      <div className="flex items-baseline gap-2.5">
                        <span className={`font-mono text-base font-bold ${profile.colors.text}`}>
                          {profile.letra}
                        </span>
                        <span className="font-semibold text-[#111318] dark:text-[#F1F5F9]">
                          {profile.nomeCurto}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4 align-middle">
                      <div className="text-[#111318] dark:text-[#E2E8F0]">
                        {profile.ritmo_geral}
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                        {profile.eixo}
                      </div>
                    </td>
                    {profile.etapas.map((etapa, idx) => (
                      <td key={etapa.codigo} className="px-4 py-4 align-middle">
                        <button
                          type="button"
                          onClick={() => onInspectProfile(key, idx)}
                          className="group flex flex-col items-start gap-1.5 rounded-md p-1 text-left transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                        >
                          <span className="font-mono text-xs font-medium text-[#111318] dark:text-[#E2E8F0]">
                            {etapa.intensidade}
                          </span>
                          <div className="flex items-center gap-1" aria-hidden="true">
                            {[1, 2, 3].map((lvl) => (
                              <span
                                key={lvl}
                                className={`h-1.5 w-3.5 rounded-xs ${
                                  lvl <= etapa.nivelNumerico
                                    ? profile.colors.barFill
                                    : 'bg-[#E2E5EC] dark:bg-[#2B313D]'
                                }`}
                              />
                            ))}
                          </div>
                        </button>
                      </td>
                    ))}
                    <td className="px-6 py-4 text-right align-middle">
                      <button
                        type="button"
                        onClick={() => onInspectProfile(key, 0)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#111318] underline decoration-[#94A3B8]/60 underline-offset-4 transition-colors hover:decoration-[#111318] dark:text-[#E2E8F0] dark:hover:text-white whitespace-nowrap shrink-0"
                      >
                        Explorar
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Stage-by-Stage Side-by-Side Comparison */}
      <section aria-label="Comparação detalhada por etapa" className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-[#111318] dark:text-[#F1F5F9]">
              Comparativo por Etapa — {stageMeta[selectedStage].fullName}
            </h2>
            <p className="mt-1 text-sm text-[#525866] dark:text-[#9CA3AF]">
              {stageMeta[selectedStage].description}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar etapa para comparação"
            className="inline-grid grid-cols-2 gap-1 rounded-xl bg-[#ECEEF2] p-1 dark:bg-[#181C24] sm:flex sm:items-center"
          >
            {STAGE_ORDER.map((stageId, idx) => {
              const active = stageId === selectedStage;
              return (
                <button
                  key={stageId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedStage(stageId)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') {
                      e.preventDefault();
                      setSelectedStage(STAGE_ORDER[(idx + 1) % STAGE_ORDER.length]);
                    } else if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      setSelectedStage(
                        STAGE_ORDER[(idx + STAGE_ORDER.length - 1) % STAGE_ORDER.length],
                      );
                    }
                  }}
                  className={`min-h-[36px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-white text-[#111318] shadow-xs dark:bg-[#232834] dark:text-white'
                      : 'text-[#525866] hover:text-[#111318] dark:text-[#9CA3AF] dark:hover:text-white'
                  }`}
                >
                  {stageMeta[stageId].shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {DISC_ORDER.map((key) => {
            const profile = profiles[key];
            const etapa = profile.etapas[currentStageIdx];

            return (
              <article
                key={key}
                className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E4E6EC] bg-white p-6 dark:border-[#242933] dark:bg-[#15181E]"
              >
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-2.5">
                      <span className={`font-mono text-lg font-bold ${profile.colors.text}`}>
                        {profile.letra}
                      </span>
                      <h3 className="text-base font-semibold text-[#111318] dark:text-[#F1F5F9]">
                        {profile.nomeCurto}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-xs text-[#525866] dark:text-[#94A3B8]">
                      <span>Prioridade {etapa.intensidade}</span>
                      <span className="flex items-center gap-0.5" aria-hidden="true">
                        {[1, 2, 3].map((lvl) => (
                          <span
                            key={lvl}
                            className={`h-1.5 w-2.5 rounded-xs ${
                              lvl <= etapa.nivelNumerico
                                ? profile.colors.barFill
                                : 'bg-[#E2E5EC] dark:bg-[#2B313D]'
                            }`}
                          />
                        ))}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#525866] dark:text-[#9CA3AF]">
                    <strong className="font-medium text-[#111318] dark:text-[#E2E8F0]">
                      Objetivo:
                    </strong>{' '}
                    {etapa.objetivo}
                  </p>

                  <div className="rounded-xl bg-[#F4F6F9] p-4 dark:bg-[#1C2029]">
                    <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                      {isParents ? 'Pergunta / fala sugerida' : 'Pergunta de auto-orientação'}
                    </p>
                    <p className="mt-1.5 text-[15px] italic leading-relaxed text-[#111318] dark:text-[#F8FAFC]">
                      “{etapa.pergunta_exemplo}”
                    </p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-[#E4E6EC] pt-4 dark:border-[#242933]">
                  <div className="flex items-start gap-2.5 text-sm text-[#7F1D1D] dark:text-[#FCA5A5]">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <p className="text-[#3F1518] dark:text-[#FDE8E8]">
                      <span className="font-medium text-[#B91C1C] dark:text-[#FCA5A5]">Evitar: </span>
                      {etapa.evitar}
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => onInspectProfile(key, currentStageIdx)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#111318] underline decoration-[#94A3B8]/60 underline-offset-4 transition-colors hover:decoration-[#111318] dark:text-[#E2E8F0] dark:hover:text-white whitespace-nowrap"
                    >
                      Explorar etapa
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
