import { useState } from 'react';
import { Award } from 'lucide-react';
import { WORLD_RECORDS } from '../../data/courseContent';
import { IgfaAndLawLab } from './IgfaAndLawLab';
import { MarinaAndGlossaryLab } from './MarinaAndGlossaryLab';

type Cap09Section = 'igfa' | 'marina' | 'records';

export function CultureIgfaAndSafetyLab() {
  const [section, setSection] = useState<Cap09Section>('igfa');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E8EAED] pb-3">
        <button
          type="button"
          onClick={() => setSection('igfa')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
            section === 'igfa'
              ? 'bg-[#174EA6] text-white border-[#174EA6]'
              : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#174EA6]'
          }`}
        >
          Bloco A · Auditor IGFA e Bandeiras de Boreste
        </button>
        <button
          type="button"
          onClick={() => setSection('marina')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
            section === 'marina'
              ? 'bg-[#174EA6] text-white border-[#174EA6]'
              : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#174EA6]'
          }`}
        >
          Bloco B · Pós-Mar, Segurança, Flashcards (54) e Glossário (56)
        </button>
        <button
          type="button"
          onClick={() => setSection('records')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
            section === 'records'
              ? 'bg-[#174EA6] text-white border-[#174EA6]'
              : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#174EA6]'
          }`}
        >
          Bloco C · Os 3 Recordes Mundiais IGFA do Brasil
        </button>
      </div>

      {section === 'igfa' && <IgfaAndLawLab />}

      {section === 'marina' && <MarinaAndGlossaryLab />}

      {section === 'records' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-[#E8EAED] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#174EA6]">
                Patrimônio Histórico · All-Tackle IGFA
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
                Os 3 Recordes Mundiais Absolutos em Águas Brasileiras
              </h3>
            </div>
            <Award className="w-5 h-5 text-[#174EA6] shrink-0" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {WORLD_RECORDS.map((rec) => (
              <div
                key={rec.species}
                className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-2"
              >
                <p className="text-xs font-mono text-[#1A73E8] font-semibold">
                  {rec.weight} ({rec.imperial})
                </p>
                <h4 className="text-base font-semibold text-[#1F1F1F]">{rec.species}</h4>
                <p className="text-xs italic text-[#5F6368]">{rec.scientific}</p>
                <p className="text-xs font-medium text-[#3C4043]">
                  {rec.angler} · {rec.location}
                </p>
                <p className="text-xs text-[#5F6368] leading-relaxed pt-1 border-t border-[#E8EAED]">
                  {rec.note}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
