import { useState } from 'react';
import { AlertCircle, CheckCircle2, Compass } from 'lucide-react';
import {
  BEGINNER_KIT_PROFILES,
  FIVE_MODALITIES,
  WORLD_RECORDS,
} from '../../data/courseContent';
import { LabTabs } from './LabTabs';

const CAP1_TABS = [
  { id: 'kit', label: '1. Monte seu Kit' },
  { id: 'modalities', label: '2. As 5 Modalidades' },
  { id: 'records', label: '3. Recordes IGFA' },
];

export function BeginnerKitAndRecordsLab() {
  const [activeTab, setActiveTab] = useState<string>('kit');
  const [selectedKitId, setSelectedKitId] = useState<string>(BEGINNER_KIT_PROFILES[0].id);

  const activeKit =
    BEGINNER_KIT_PROFILES.find((k) => k.id === selectedKitId) ?? BEGINNER_KIT_PROFILES[0];

  return (
    <div className="space-y-3.5">
      <LabTabs tabs={CAP1_TABS} activeId={activeTab} onChange={setActiveTab} />

      {activeTab === 'kit' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="border-b border-[#E8EAED] pb-3 space-y-0.5">
            <p className="text-[11px] font-semibold text-[#1A73E8]">Consultor Prático</p>
            <h3 className="text-base sm:text-lg font-bold text-[#1F1F1F]">
              Monte seu Primeiro Kit Equilibrado
            </h3>
            <p className="text-xs sm:text-sm text-[#5F6368] leading-[1.48]">
              Escolha onde pretende pescar primeiro para ver o conjunto certo e a armadilha de loja que vale evitar.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {BEGINNER_KIT_PROFILES.map((profile) => {
              const active = profile.id === activeKit.id;
              return (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => setSelectedKitId(profile.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                      : 'bg-white text-[#3C4043] border-[#DADCE0] hover:bg-[#F8F9FA]'
                  }`}
                >
                  {profile.label}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-[#F8F9FA] border border-[#E8EAED] p-4 space-y-3.5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="rounded-xl bg-white border border-[#E8EAED] p-3 space-y-1">
                <p className="text-[11px] font-semibold text-[#1A73E8]">Molinete ou Carretilha</p>
                <p className="text-xs sm:text-sm font-semibold text-[#1F1F1F] leading-snug">
                  {activeKit.reelType}
                </p>
              </div>
              <div className="rounded-xl bg-white border border-[#E8EAED] p-3 space-y-1">
                <p className="text-[11px] font-semibold text-[#1A73E8]">Vara Recomendada</p>
                <p className="text-xs sm:text-sm font-semibold text-[#1F1F1F] leading-snug">
                  {activeKit.rodSpec}
                </p>
              </div>
              <div className="rounded-xl bg-white border border-[#E8EAED] p-3 space-y-1">
                <p className="text-[11px] font-semibold text-[#1A73E8]">Linha e Líder</p>
                <p className="text-xs sm:text-sm font-semibold text-[#1F1F1F] leading-snug">
                  {activeKit.lineSpec}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm leading-[1.48]">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#188038] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-[#202124]">
                  <strong className="font-semibold text-[#1F1F1F]">Por que funciona:</strong>{' '}
                  {activeKit.whyItWorks}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#C5221F] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-[#202124]">
                  <strong className="font-semibold text-[#C5221F]">O que evitar:</strong>{' '}
                  {activeKit.avoidTrap}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'modalities' && (
        <section className="mooc-card p-4 sm:p-5 space-y-3.5">
          <div className="border-b border-[#E8EAED] pb-3">
            <h3 className="text-base sm:text-lg font-bold text-[#1F1F1F]">
              As 5 Grandes Modalidades no Brasil
            </h3>
            <p className="text-xs sm:text-sm text-[#5F6368] mt-0.5">
              Do pesqueiro de fim de semana ao alto-mar: onde cada disciplina acontece e o que ela desenvolve.
            </p>
          </div>

          <div className="divide-y divide-[#F1F3F4]">
            {FIVE_MODALITIES.map((mod, idx) => (
              <div
                key={mod.name}
                className="py-3 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-2 items-start"
              >
                <div className="md:col-span-4 space-y-0.5">
                  <p className="font-mono text-[11px] text-[#1A73E8] font-semibold">
                    {String(idx + 1).padStart(2, '0')} · {mod.depth}
                  </p>
                  <h4 className="text-sm font-bold text-[#1F1F1F]">{mod.name}</h4>
                </div>
                <div className="md:col-span-8 space-y-1 text-xs text-[#202124] leading-[1.48]">
                  <p>
                    <strong className="text-[#1F1F1F]">Alvos:</strong> {mod.targets}
                  </p>
                  <p>
                    <strong className="text-[#1F1F1F]">Equipamento:</strong> {mod.tackle}
                  </p>
                  <p className="text-[#5F6368]">{mod.beginnerNote}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'records' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="border-b border-[#E8EAED] pb-3 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#1F1F1F]">
                3 Recordes Mundiais IGFA em Águas Brasileiras
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6368] mt-0.5">
                Marcas homologadas no talude do Espírito Santo e do Rio de Janeiro.
              </p>
            </div>
            <Compass className="w-5 h-5 text-[#1A73E8] hidden sm:block shrink-0" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {WORLD_RECORDS.map((rec) => (
              <div
                key={rec.species}
                className="rounded-xl p-3.5 bg-[#F8F9FA] border border-[#E8EAED] space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-0.5">
                  <p className="font-mono text-xl font-bold text-[#1A73E8] tabular-nums">
                    {rec.weight}
                  </p>
                  <p className="text-[11px] font-mono text-[#5F6368]">{rec.imperial}</p>
                  <h4 className="text-sm font-bold text-[#1F1F1F] pt-1">{rec.species}</h4>
                  <p className="text-xs italic text-[#5F6368]">{rec.scientific}</p>
                </div>
                <div className="pt-2 border-t border-[#E8EAED] space-y-1">
                  <p className="text-xs font-semibold text-[#1F1F1F]">
                    {rec.angler} · {rec.location}
                  </p>
                  <p className="text-xs text-[#5F6368] leading-[1.48]">{rec.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
