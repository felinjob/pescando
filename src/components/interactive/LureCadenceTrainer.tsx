import { useEffect, useRef, useState } from 'react';
import { Activity, RotateCcw } from 'lucide-react';
import {
  LURE_CADENCES,
  evaluateCadenceTap,
  type LureCadenceId,
} from '../../lib/diplomaStamps';

export function LureCadenceTrainer() {
  const [selectedId, setSelectedId] = useState<LureCadenceId>('zara');
  const [tapCount, setTapCount] = useState(0);
  const [lastIntervalMs, setLastIntervalMs] = useState<number>(0);
  const [streak, setStreak] = useState(0);
  const [lureStep, setLureStep] = useState(0);
  const lastTapRef = useRef<number | null>(null);

  const profile = LURE_CADENCES.find((c) => c.id === selectedId) ?? LURE_CADENCES[0];

  const resetTrainer = (nextId?: LureCadenceId) => {
    if (nextId) setSelectedId(nextId);
    setTapCount(0);
    setLastIntervalMs(0);
    setStreak(0);
    setLureStep(0);
    lastTapRef.current = null;
  };

  const handleTap = () => {
    const now = performance.now();
    const interval = lastTapRef.current ? Math.round(now - lastTapRef.current) : 0;
    lastTapRef.current = now;

    setTapCount((prev) => prev + 1);
    setLastIntervalMs(interval);
    setLureStep((prev) => (prev + 1) % 8);

    if (interval > 0) {
      const evalRes = evaluateCadenceTap(profile, interval);
      setStreak((prev) => (evalRes.status === 'ideal' ? prev + 1 : 0));
    }
  };

  // Gentle visual position of the watercolor lure along the water strip
  const lureX = 12 + lureStep * 10.5;
  const lureY =
    selectedId === 'zara'
      ? lureStep % 2 === 0
        ? 26
        : 40
      : selectedId === 'popper'
        ? 30
        : selectedId === 'twitch'
          ? lureStep % 2 === 0
            ? 56
            : 48
          : 44 + (lureStep % 3) * 14;

  const feedback =
    tapCount === 0
      ? `Toque no botão abaixo no ritmo indicado (${profile.idealLabel}) para sentir a cadência.`
      : evaluateCadenceTap(profile, lastIntervalMs).label;

  const feedbackStatus =
    tapCount === 0 ? 'idle' : evaluateCadenceTap(profile, lastIntervalMs).status;

  useEffect(() => {
    lastTapRef.current = null;
  }, [selectedId]);

  return (
    <section className="mooc-card p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#E8EAED] dark:border-[#273443]">
        <div>
          <p className="text-xs font-semibold text-[#1A73E8] dark:text-[#8AB4F8] inline-flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Treinador Interativo de Ritmo</span>
          </p>
          <h3 className="text-lg sm:text-xl font-semibold text-[#1F1F1F] dark:text-[#EAECEF] mt-0.5">
            Cadência de Trabalho de Iscas Artificiais
          </h3>
        </div>
        <span className="font-mono text-xs text-[#188038] dark:text-[#6DD58C] tabular-nums">
          Sequência ideal: {streak}
        </span>
      </div>

      {/* Lure selector — flex-wrap so zero buttons ever clip */}
      <div className="flex flex-wrap gap-1.5">
        {LURE_CADENCES.map((item) => {
          const active = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => resetTrainer(item.id)}
              aria-pressed={active}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                active
                  ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                  : 'bg-white dark:bg-[#141D26] text-[#3C4043] dark:text-[#C9D3DE] border-[#DADCE0] dark:border-[#2E3C4C] hover:border-[#1A73E8]'
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Watercolor Water Column Animation Stage */}
      <div className="relative rounded-xl border border-[#DCE7F2] dark:border-[#273443] overflow-hidden bg-gradient-to-b from-[#F5FAFF] via-[#E5F2FB] to-[#CFE6F6] dark:from-[#16222E] dark:via-[#182B3A] dark:to-[#13222E] p-3">
        <svg viewBox="0 0 420 110" className="w-full h-24 sm:h-28" role="img" aria-label={`Simulação visual da isca ${profile.name}`}>
          {/* Water surface wave */}
          <path
            d="M0 24 Q 35 19, 70 24 T 140 24 T 210 24 T 280 24 T 350 24 T 420 24"
            fill="none"
            stroke="#5A9AD4"
            strokeWidth="1.5"
            opacity="0.7"
          />
          {/* Subtle trail path */}
          <path
            d={
              selectedId === 'zara'
                ? 'M 25 32 Q 60 22, 95 36 T 165 30 T 235 36 T 305 30 T 375 34'
                : selectedId === 'slow-jig'
                  ? 'M 30 85 L 95 45 L 155 82 L 220 42 L 285 80 L 350 46'
                  : 'M 25 50 L 95 50 L 145 44 L 210 54 L 285 46 L 370 50'
            }
            fill="none"
            stroke="#1A73E8"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            opacity="0.4"
          />

          {/* Animated Watercolor Lure Silhouette */}
          <g
            style={{
              transform: `translate(${lureX * 3.6}px, ${lureY}px)`,
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Splash rings for Popper / Zara */}
            {tapCount > 0 && (selectedId === 'popper' || selectedId === 'zara') && (
              <ellipse
                cx="0"
                cy="-4"
                rx="18"
                ry="5"
                fill="none"
                stroke="#1A73E8"
                strokeWidth="1.2"
                opacity="0.55"
              />
            )}
            <path
              d="M-16 0 C-10 -6, 8 -6, 16 0 C8 6, -10 6, -16 0 Z"
              fill={selectedId === 'slow-jig' ? '#D99B38' : '#188038'}
              fillOpacity="0.82"
              stroke="#1F1F1F"
              strokeWidth="1.2"
            />
            <circle cx="9" cy="-1.2" r="1.6" fill="#FFFFFF" />
            <circle cx="9.4" cy="-1.2" r="0.8" fill="#1F1F1F" />
          </g>
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#C6DAF2]/60 dark:border-[#2B3F54] text-xs">
          <span className="font-medium text-[#174EA6] dark:text-[#8AB4F8]">
            Alvo: {profile.idealLabel}
          </span>
          <span
            className={`font-medium ${
              feedbackStatus === 'ideal'
                ? 'text-[#188038] dark:text-[#6DD58C]'
                : feedbackStatus === 'idle'
                  ? 'text-[#5F6368] dark:text-[#9AA7B5]'
                  : 'text-[#B06000] dark:text-[#F6C86E]'
            }`}
          >
            {feedback}
          </span>
        </div>
      </div>

      {/* Tap Control & Tip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-[#3C4043] dark:text-[#C4CFD9] leading-[1.48] max-w-xl">
          {profile.tip}
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleTap}
            className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#1A73E8] text-white hover:bg-[#1557B0] active:scale-95 transition-all shadow-xs"
          >
            Dar Toque de Ponta ({tapCount})
          </button>
          {tapCount > 0 && (
            <button
              type="button"
              onClick={() => resetTrainer()}
              aria-label="Reiniciar cadência"
              className="p-2 rounded-full border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#141D26] text-[#5F6368] hover:text-[#1F1F1F]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
