import { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Cloud,
  Download,
  HardDrive,
  Lock,
  LogIn,
  Printer,
} from 'lucide-react';
import { COURSE_CHAPTERS } from '../data/courseContent';
import { SPECIES_PLATES } from '../data/speciesImages';
import { useCourse } from '../context/CourseContext';
import { isCourseDiplomaUnlocked } from '../lib/courseProgress';
import {
  DEFAULT_NOBLE_STAMP_ID,
  NOBLE_FISH_STAMPS,
  resolveNobleFishStamp,
  type NobleFishStampId,
} from '../lib/diplomaStamps';
import { BiomePassportSection } from './BiomePassportSection';
import {
  BackToHomeBar,
  NobleFishStampMedallion,
  WatercolorDrops,
} from './WatercolorAccents';
import type { AppView } from './TopNav';

const STAMP_STORAGE_KEY = 'aprendendo_pescar_diploma_stamp_v1';

interface DashboardViewProps {
  onOpenChapter: (chapterId: string) => void;
  onNavigate: (view: AppView) => void;
  onOpenPocketGuide: () => void;
}

/**
 * Draws curved circular text around a rubber stamp on HTML5 Canvas.
 */
function drawCircularStampText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  arcSpan: number,
  reverse = false
) {
  const chars = text.split('');
  if (chars.length === 0) return;
  const step = arcSpan / Math.max(1, chars.length - 1);

  ctx.save();
  for (let i = 0; i < chars.length; i += 1) {
    const angle = reverse
      ? startAngle - i * step
      : startAngle + i * step;
    ctx.save();
    ctx.translate(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
    ctx.rotate(reverse ? angle - Math.PI / 2 : angle + Math.PI / 2);
    ctx.fillText(chars[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

export function DashboardView({
  onOpenChapter,
  onNavigate,
  onOpenPocketGuide,
}: DashboardViewProps) {
  const {
    user,
    displayName,
    chapters,
    examAttempts,
    summary,
    signInWithGoogle,
    setDisplayName,
  } = useCourse();

  const [nameInput, setNameInput] = useState(displayName);
  const [nameSaved, setNameSaved] = useState(false);
  const [selectedStampId, setSelectedStampId] = useState<NobleFishStampId>(() => {
    try {
      const saved = window.localStorage.getItem(STAMP_STORAGE_KEY);
      return resolveNobleFishStamp(saved).id;
    } catch {
      return DEFAULT_NOBLE_STAMP_ID;
    }
  });

  const activeStamp = useMemo(() => resolveNobleFishStamp(selectedStampId), [selectedStampId]);

  const handleSelectStamp = (id: NobleFishStampId) => {
    setSelectedStampId(id);
    try {
      window.localStorage.setItem(STAMP_STORAGE_KEY, id);
    } catch {
      // Ignore storage quota errors in private browsing
    }
  };

  const bestPassingExam = useMemo(() => {
    const passed = examAttempts.filter((a) => a.passed);
    if (passed.length === 0) return null;
    return passed.reduce((best, cur) => (cur.score > best.score ? cur : best), passed[0]);
  }, [examAttempts]);

  const diplomaUnlocked = isCourseDiplomaUnlocked({
    isAuthenticated: Boolean(user),
    completedChapters: summary.completedChapters,
    totalChapters: summary.totalChapters,
    finalExamPassed: summary.finalExamPassed,
  });

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    await setDisplayName(nameInput);
    setNameSaved(true);
    setTimeout(() => setNameSaved(false), 2500);
  };

  const handleDownloadDiplomaPng = () => {
    if (!diplomaUnlocked || !bestPassingExam) return;

    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 960;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const issuedAt = new Date(bestPassingExam.createdAtIso).toLocaleDateString('pt-BR');
    const scoreLabel = `${bestPassingExam.score}/${bestPassingExam.total} (${bestPassingExam.percentage}%)`;

    const drawAndExport = (fishImg: HTMLImageElement | null) => {
      // Warm cotton watercolor paper ground
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Soft layered wet-on-wet watercolor corner washes
      const washTL = ctx.createRadialGradient(180, 140, 20, 180, 140, 440);
      washTL.addColorStop(0, activeStamp.washStartRgba);
      washTL.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = washTL;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const washBR = ctx.createRadialGradient(1220, 820, 20, 1220, 820, 460);
      washBR.addColorStop(0, activeStamp.washEndRgba);
      washBR.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = washBR;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle watercolor micro-droplets in corners
      ctx.fillStyle = activeStamp.accentHex;
      const drops: Array<[number, number, number, number]> = [
        [118, 134, 5, 0.14],
        [142, 102, 3, 0.18],
        [95, 162, 2.5, 0.12],
        [1275, 810, 5.5, 0.14],
        [1246, 842, 3, 0.16],
        [1304, 780, 2.5, 0.12],
      ];
      for (const [x, y, r, alpha] of drops) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Fine double botanical frame
      ctx.strokeStyle = activeStamp.accentHex;
      ctx.lineWidth = 3.5;
      ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

      ctx.strokeStyle = '#C8D6E4';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(64, 64, canvas.width - 128, canvas.height - 128);

      ctx.textAlign = 'center';
      ctx.fillStyle = activeStamp.accentHex;
      ctx.font = '600 20px Inter, sans-serif';
      ctx.fillText('APRENDENDO A PESCAR · CURSO ABERTO BRASIL', 700, 132);

      ctx.fillStyle = '#1F1F1F';
      ctx.font = '700 48px Georgia, serif';
      ctx.fillText('Diploma Oficial de Conclusão', 700, 204);

      // Authentic Inked Circular Rubber Stamp Medallion (slight organic -3.5° rotation)
      const cx = 700;
      const cy = 334;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((-3.5 * Math.PI) / 180);
      ctx.translate(-cx, -cy);

      // Cotton stamp backing
      ctx.beginPath();
      ctx.arc(cx, cy, 94, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();

      // Watercolor fish inside inner core
      if (fishImg) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, 58, 0, Math.PI * 2);
        ctx.clip();
        const scale = Math.min(118 / fishImg.width, 84 / fishImg.height);
        const dw = fishImg.width * scale;
        const dh = fishImg.height * scale;
        ctx.drawImage(fishImg, cx - dw / 2, cy - dh / 2, dw, dh);
        ctx.restore();
      }

      // Outer distressed rubber-stamp ring
      ctx.globalAlpha = 0.88;
      ctx.strokeStyle = activeStamp.accentHex;
      ctx.lineWidth = 3.5;
      ctx.setLineDash([28, 3, 52, 2.5, 36, 3]);
      ctx.beginPath();
      ctx.arc(cx, cy, 92, 0, Math.PI * 2);
      ctx.stroke();

      // Inner dotted stamp ring
      ctx.lineWidth = 1.3;
      ctx.setLineDash([4, 3.5]);
      ctx.beginPath();
      ctx.arc(cx, cy, 84, 0, Math.PI * 2);
      ctx.stroke();

      // Inner solid frame around fish
      ctx.setLineDash([]);
      ctx.lineWidth = 1.4;
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.arc(cx, cy, 58, 0, Math.PI * 2);
      ctx.stroke();

      // Curved circular rubber stamp typography
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = activeStamp.accentHex;
      ctx.font = '700 11px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      drawCircularStampText(
        ctx,
        `★ ${activeStamp.title.toUpperCase()} ★`,
        cx,
        cy,
        71,
        -Math.PI * 0.82,
        Math.PI * 0.64,
        false
      );
      ctx.font = '600 9.5px monospace';
      drawCircularStampText(
        ctx,
        'APRENDENDO A PESCAR · BRASIL',
        cx,
        cy,
        71,
        Math.PI * 0.82,
        Math.PI * 0.64,
        true
      );

      // Left & right tiny stamp dots
      ctx.beginPath();
      ctx.arc(cx - 72, cy, 2.6, 0, Math.PI * 2);
      ctx.arc(cx + 72, cy, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = activeStamp.accentHex;
      ctx.font = '600 15px Inter, sans-serif';
      ctx.fillText(`CARIMBO ESCOLHIDO · ${activeStamp.name.toUpperCase()}`, 700, 456);

      ctx.fillStyle = '#5F6368';
      ctx.font = '400 22px Inter, sans-serif';
      ctx.fillText('Certificamos que', 700, 502);

      ctx.fillStyle = '#1F1F1F';
      ctx.font = '700 46px Georgia, serif';
      ctx.fillText(displayName, 700, 566);

      ctx.strokeStyle = '#DADCE0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(360, 594);
      ctx.lineTo(1040, 594);
      ctx.stroke();

      ctx.fillStyle = '#5F6368';
      ctx.font = '400 21px Inter, sans-serif';
      ctx.fillText(
        `carimbou as ${COURSE_CHAPTERS.length} insígnias em aquarela e completou o desafio final de:`,
        700,
        640
      );

      ctx.fillStyle = '#174EA6';
      ctx.font = '700 29px Georgia, serif';
      ctx.fillText('A Arte da Pesca: Tratado das Águas · Aprendendo a Pescar', 700, 686);

      ctx.fillStyle = '#5F6368';
      ctx.font = '400 18px sans-serif';
      ctx.fillText(
        'Ictiologia, Leitura de Água, Engenharia de Tralha, Táticas, Conservação, IGFA e Legislação 2026',
        700,
        726
      );

      ctx.fillStyle = '#1F1F1F';
      ctx.font = '600 19px monospace';
      ctx.fillText(`Prova Final: ${scoreLabel}   ·   Emissão: ${issuedAt}`, 700, 792);

      ctx.fillStyle = '#188038';
      ctx.font = '600 17px monospace';
      ctx.fillText(`Código de Autenticidade: ${bestPassingExam.certificateCode}`, 700, 832);

      ctx.fillStyle = '#5F6368';
      ctx.font = '400 15px Inter, sans-serif';
      ctx.fillText('Aprendendo a Pescar · desenvolvido por darkmode.id', 700, 878);

      const link = document.createElement('a');
      link.download = `diploma-aprendendo-a-pescar-${activeStamp.id}-${bestPassingExam.certificateCode}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };

    const fishSrc = SPECIES_PLATES[activeStamp.speciesKey];
    if (fishSrc) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => drawAndExport(img);
      img.onerror = () => drawAndExport(null);
      img.src = fishSrc;
    } else {
      drawAndExport(null);
    }
  };

  return (
    <div className="bg-white dark:bg-[#111921]">
      <header className="no-print relative overflow-hidden bg-[#DCE9F8] dark:bg-[#162332] border-b border-[#C6DAF2] dark:border-[#24374D]">
        <WatercolorDrops tone="cerulean" position="top-right" variant="arcs-e" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
              Passaporte de Campo e Diploma
            </p>
            <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] tracking-tight">
              Sua Jornada até o Diploma
            </h1>
            <div className="flex items-center gap-2 text-xs text-[#3C4043] dark:text-[#CBD5DF] pt-1">
              {user ? (
                <>
                  <Cloud className="w-4 h-4 text-[#188038] dark:text-[#6DD58C]" aria-hidden="true" />
                  <span>Sincronizado na sua conta Google ({user.email})</span>
                </>
              ) : (
                <>
                  <HardDrive className="w-4 h-4 text-[#B06000] dark:text-[#F6C86E]" aria-hidden="true" />
                  <span>Entre com Google para carimbar suas insígnias e conquistar o Diploma Oficial</span>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenPocketGuide}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-white/90 dark:bg-[#1C2733] text-[#1F1F1F] dark:text-[#EAECEF] border border-[#C6DAF2] dark:border-[#32455A] hover:border-[#1A73E8] transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#1A73E8]" aria-hidden="true" />
              <span>Guia de Bolso (1 pág.)</span>
            </button>

            {!user && (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-[#1A73E8] text-white hover:bg-[#1557B0] transition-colors shrink-0"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Entrar com Google</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* 1. Passaporte de 7 Insígnias em Aquarela */}
        <BiomePassportSection
          chaptersProgress={chapters}
          completedCount={summary.completedChapters}
          totalChapters={summary.totalChapters}
          finalExamPassed={summary.finalExamPassed}
          diplomaUnlocked={diplomaUnlocked}
          isAuthenticated={Boolean(user)}
          onOpenChapter={onOpenChapter}
          onOpenExam={() => onNavigate('exam')}
        />

        {/* 2. Single Official Watercolor Course Diploma + Rubber-Stamp Fish Picker */}
        <section aria-labelledby="diploma-heading" className="space-y-4">
          <div className="no-print flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#1A73E8] dark:text-[#8AB4F8]">Conquista Final</p>
              <h2
                id="diploma-heading"
                className="font-editorial text-xl sm:text-2xl font-bold text-[#1F1F1F] dark:text-[#EAECEF]"
              >
                Diploma Oficial em Aquarela
              </h2>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                diplomaUnlocked
                  ? 'bg-[#E6F4EA] text-[#188038]'
                  : 'bg-[#F1F3F4] dark:bg-[#1E2A36] text-[#5F6368] dark:text-[#A8B5C2]'
              }`}
            >
              {diplomaUnlocked ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Liberado para carimbar e baixar</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Bloqueado até concluir o curso</span>
                </>
              )}
            </span>
          </div>

          {diplomaUnlocked && bestPassingExam ? (
            <>
              {/* Authentic Rubber-Stamp Picker (Unlocked) */}
              <div className="no-print mooc-card p-4 sm:p-5 space-y-3">
                <div>
                  <p className="text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
                    Escolha o carimbo do seu Diploma
                  </p>
                  <p className="text-xs text-[#5F6368] dark:text-[#9AA7B5] leading-relaxed">
                    Toque em um dos 3 peixes nobres abaixo para carimbar na hora a estampa do seu certificado oficial.
                  </p>
                </div>
                <div
                  className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  role="radiogroup"
                  aria-label="Escolha do carimbo de peixe nobre do diploma"
                >
                  {NOBLE_FISH_STAMPS.map((stamp) => {
                    const isSelected = stamp.id === activeStamp.id;
                    return (
                      <button
                        key={stamp.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectStamp(stamp.id)}
                        className={`text-left rounded-2xl p-3 border transition-all flex items-center gap-3 ${
                          isSelected
                            ? 'bg-[#F0F7FF] dark:bg-[#1B2D40] border-[#1A73E8] ring-1 ring-[#1A73E8]'
                            : 'bg-white dark:bg-[#18222C] border-[#DADCE0] dark:border-[#2E3C4C] hover:border-[#1A73E8]'
                        }`}
                      >
                        <div className="light-paper-surface shrink-0">
                          <NobleFishStampMedallion
                            fishSrc={SPECIES_PLATES[stamp.speciesKey]}
                            fishName={stamp.name}
                            stampTitle={stamp.title}
                            accentHex={stamp.accentHex}
                            size="sm"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#1F1F1F] dark:text-[#EAECEF] truncate">
                            {stamp.name}
                          </p>
                          <p
                            className="text-[11px] font-semibold"
                            style={{ color: stamp.accentHex }}
                          >
                            {stamp.title}
                          </p>
                          <p className="text-[10px] text-[#5F6368] dark:text-[#9AA7B5] leading-snug">
                            {stamp.arena}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Watercolor Official Diploma Stationery (Always crisp cotton paper) */}
              <div
                className="certificate-print-sheet light-paper-surface rounded-2xl p-3 sm:p-5 border-2 bg-white shadow-sm"
                style={{ borderColor: activeStamp.accentHex }}
              >
                <div
                  className="relative overflow-hidden rounded-xl border border-[#D4E2EE] p-6 sm:p-10 text-center space-y-5 bg-white"
                  style={{
                    backgroundImage: `radial-gradient(ellipse 60% 50% at 8% 10%, ${activeStamp.washStartRgba}, transparent 68%), radial-gradient(ellipse 58% 48% at 92% 92%, ${activeStamp.washEndRgba}, transparent 68%)`,
                  }}
                >
                  <WatercolorDrops tone="cerulean" position="top-right" variant="droplets-b" />
                  <WatercolorDrops tone="ochre" position="bottom-left" variant="mist-d" />

                  <div className="relative space-y-1.5">
                    <p
                      className="text-[11px] font-semibold tracking-wider uppercase"
                      style={{ color: activeStamp.accentHex }}
                    >
                      Aprendendo a Pescar · Curso Aberto Brasil
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1F1F1F]">
                      Diploma Oficial de Conclusão
                    </h3>
                  </div>

                  {/* Stamped Circular Rubber-Stamp Medallion with Press Animation */}
                  <div className="relative flex flex-col items-center gap-2 py-1">
                    <NobleFishStampMedallion
                      key={activeStamp.id}
                      fishSrc={SPECIES_PLATES[activeStamp.speciesKey]}
                      fishName={`Carimbo em aquarela: ${activeStamp.name} (${activeStamp.scientificName})`}
                      stampTitle={activeStamp.title}
                      accentHex={activeStamp.accentHex}
                      size="lg"
                      animated
                    />
                    <span
                      className="text-[11px] font-mono font-semibold uppercase tracking-wider"
                      style={{ color: activeStamp.accentHex }}
                    >
                      Carimbo · {activeStamp.name} ({activeStamp.scientificName})
                    </span>
                  </div>

                  <div className="relative space-y-1.5">
                    <p className="text-xs text-[#5F6368]">Certificamos que</p>
                    <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#1F1F1F] border-b border-[#E2E8F0] pb-3 max-w-md mx-auto">
                      {displayName}
                    </p>
                  </div>

                  <div className="relative space-y-1 max-w-lg mx-auto">
                    <p className="text-xs text-[#5F6368] leading-relaxed">
                      carimbou todas as {COURSE_CHAPTERS.length} insígnias em aquarela do passaporte e concluiu a Prova Final de:
                    </p>
                    <p className="text-base sm:text-lg font-bold text-[#174EA6]">
                      A Arte da Pesca: Tratado das Águas · Aprendendo a Pescar
                    </p>
                  </div>

                  <div className="relative pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#5F6368] tabular-nums">
                    <span>
                      Prova Final: {bestPassingExam.score}/{bestPassingExam.total} ({bestPassingExam.percentage}%)
                    </span>
                    <span>
                      Emissão: {new Date(bestPassingExam.createdAtIso).toLocaleDateString('pt-BR')}
                    </span>
                    <span className="text-[#188038] font-semibold">
                      {bestPassingExam.certificateCode}
                    </span>
                  </div>
                </div>
              </div>

              <div className="no-print mooc-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <form
                  onSubmit={(e) => void handleSaveName(e)}
                  className="flex flex-wrap items-center gap-2"
                >
                  <label htmlFor="diploma-student-name" className="text-xs text-[#5F6368] dark:text-[#9AA7B5]">
                    Nome no diploma:
                  </label>
                  <input
                    id="diploma-student-name"
                    type="text"
                    maxLength={80}
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="px-3 py-1.5 rounded-xl text-xs bg-[#F8F9FA] dark:bg-[#141D26] border border-[#DADCE0] dark:border-[#2E3C4C] text-[#1F1F1F] dark:text-[#EAECEF] w-48 focus:outline-none focus:border-[#1A73E8] focus:bg-white dark:focus:bg-[#18222C]"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-full text-xs font-medium border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] text-[#1F1F1F] dark:text-[#EAECEF] hover:bg-[#F8F9FA] transition-colors"
                  >
                    Salvar
                  </button>
                  {nameSaved && <span className="text-xs text-[#188038] dark:text-[#7CD9A3] font-medium">Salvo</span>}
                </form>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadDiplomaPng}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-[#1F1F1F] dark:text-[#EAECEF] bg-white dark:bg-[#18222C] border border-[#DADCE0] dark:border-[#2E3C4C] hover:bg-[#F8F9FA] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Baixar Diploma (PNG)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white bg-[#1A73E8] hover:bg-[#1557B0] transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Imprimir / PDF</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* STRICTLY LOCKED STATE: Zero download/print buttons + preview of 3 authentic rubber-stamp fish */
            <div className="relative overflow-hidden mooc-card wc-wash-diploma p-6 sm:p-8 space-y-6">
              <WatercolorDrops tone="cerulean" position="top-right" variant="bloom-a" />
              <div className="relative flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white dark:bg-[#18222C] border border-[#C6DAF2] dark:border-[#32455A] text-[#174EA6] dark:text-[#8AB4F8] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[#1F1F1F] dark:text-[#EAECEF]">
                    Lembrança exclusiva para quem conclui a jornada
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#A8B5C2] leading-relaxed">
                    Completando as 3 etapas abaixo, você libera o Diploma em aquarela e escolhe qual dos 3 carimbos de peixes nobres quer estampar na hora.
                  </p>
                </div>
              </div>

              {/* 3-Step Unlock Checklist */}
              <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div
                  className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                    user
                      ? 'bg-[#E6F4EA] border-[#A8DAB5] text-[#13533A]'
                      : 'bg-white/90 dark:bg-[#18222C] border-[#DADCE0] dark:border-[#2E3C4C] text-[#3C4043] dark:text-[#CBD5DF]'
                  }`}
                >
                  <p className="font-semibold flex items-center gap-1.5">
                    {user ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#188038]" aria-hidden="true" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-[#5F6368]" aria-hidden="true" />
                    )}
                    <span>1. Conta Google</span>
                  </p>
                  <p className="opacity-85">
                    {user ? 'Conectada com sucesso.' : 'Faça login para registrar seu nome e notas.'}
                  </p>
                </div>

                <div
                  className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                    summary.allChaptersCompleted
                      ? 'bg-[#E6F4EA] border-[#A8DAB5] text-[#13533A]'
                      : 'bg-white/90 dark:bg-[#18222C] border-[#DADCE0] dark:border-[#2E3C4C] text-[#3C4043] dark:text-[#CBD5DF]'
                  }`}
                >
                  <p className="font-semibold flex items-center gap-1.5">
                    {summary.allChaptersCompleted ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#188038]" aria-hidden="true" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-[#5F6368]" aria-hidden="true" />
                    )}
                    <span>2. {summary.totalChapters} Insígnias</span>
                  </p>
                  <p className="opacity-85 tabular-nums">
                    {summary.completedChapters} de {summary.totalChapters} concluídos no quiz (mín. 3/4).
                  </p>
                </div>

                <div
                  className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                    summary.finalExamPassed
                      ? 'bg-[#E6F4EA] border-[#A8DAB5] text-[#13533A]'
                      : 'bg-white/90 dark:bg-[#18222C] border-[#DADCE0] dark:border-[#2E3C4C] text-[#3C4043] dark:text-[#CBD5DF]'
                  }`}
                >
                  <p className="font-semibold flex items-center gap-1.5">
                    {summary.finalExamPassed ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#188038]" aria-hidden="true" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-[#5F6368]" aria-hidden="true" />
                    )}
                    <span>3. Prova Final</span>
                  </p>
                  <p className="opacity-85 tabular-nums">
                    {summary.finalExamPassed
                      ? `Aprovado (${summary.bestFinalExamScore}/${summary.bestFinalExamTotal}).`
                      : 'Atingir 12/15 (80%) ou mais no exame integrador.'}
                  </p>
                </div>
              </div>

              {/* Preview of the 3 Rubber-Stamp Fish Seals */}
              <div className="relative pt-3 border-t border-[#DCE7F2] dark:border-[#2A3B4C] space-y-3">
                <p className="text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
                  Carimbos disponíveis para estampar seu Diploma ao concluir:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {NOBLE_FISH_STAMPS.map((stamp) => (
                    <div
                      key={stamp.id}
                      className="rounded-2xl bg-white/95 dark:bg-[#18222C] border border-[#DCE7F2] dark:border-[#2B3B4D] p-3.5 flex items-center gap-3"
                    >
                      <div className="light-paper-surface shrink-0">
                        <NobleFishStampMedallion
                          fishSrc={SPECIES_PLATES[stamp.speciesKey]}
                          fishName={stamp.name}
                          stampTitle={stamp.title}
                          accentHex={stamp.accentHex}
                          size="sm"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#1F1F1F] dark:text-[#EAECEF]">
                          {stamp.name}
                        </p>
                        <p
                          className="text-[11px] font-semibold"
                          style={{ color: stamp.accentHex }}
                        >
                          {stamp.title}
                        </p>
                        <p className="text-[10px] text-[#5F6368] dark:text-[#9AA7B5] leading-snug">
                          {stamp.arena}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* 3. Compact Final Exam History (when attempts exist) */}
        {examAttempts.length > 0 && (
          <section className="no-print mooc-card p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-bold text-[#1F1F1F] dark:text-[#EAECEF]">
                Histórico da Prova Final
              </h2>
              <span className="text-xs font-mono text-[#5F6368] dark:text-[#9AA7B5]">
                Média nos quizzes: {summary.averageModuleQuizPct}%
              </span>
            </div>
            <div className="divide-y divide-[#F1F3F4] dark:divide-[#243242] text-xs sm:text-sm">
              {examAttempts.map((att) => (
                <div key={att.id} className="py-2.5 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[#5F6368] dark:text-[#9AA7B5] tabular-nums">
                    {new Date(att.createdAtIso).toLocaleString('pt-BR')}
                  </span>
                  <span className="font-mono font-semibold text-[#1F1F1F] dark:text-[#EAECEF] tabular-nums">
                    {att.score}/{att.total} ({att.percentage}%)
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      att.passed
                        ? 'text-[#188038] dark:text-[#7CD9A3]'
                        : 'text-[#C5221F] dark:text-[#F28B82]'
                    }`}
                  >
                    {att.passed ? 'Aprovado (80%+)' : 'Abaixo de 80%'}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        <BackToHomeBar
          onBackHome={() => onNavigate('home')}
          contextNote={`Continue estudando os capítulos para completar suas ${summary.totalChapters} insígnias em aquarela.`}
        />
      </div>
    </div>
  );
}
