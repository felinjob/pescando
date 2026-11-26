import { useState, type ReactNode } from 'react';
import { Compass, ZoomIn, ZoomOut } from 'lucide-react';
import type { HotspotSpec } from '../data/courseContent';

export interface PlateInteractiveItem {
  id: string;
  label: string;
  title: string;
  metric?: string;
  detail: string;
  xPct?: number;
  yPct?: number;
}

interface EditorialPlateProps {
  src?: string;
  customGraphic?: ReactNode;
  alt: string;
  caption?: string;
  figureCode?: string;
  aspectClass?: string;
  items?: PlateInteractiveItem[];
  hotspots?: HotspotSpec[];
  activeId?: string;
  activeHotspotId?: string;
  onSelect?: (id: string) => void;
  onSelectHotspot?: (hotspot: HotspotSpec) => void;
  showImagePins?: boolean;
}

export function EditorialPlate({
  src,
  customGraphic,
  alt,
  caption,
  figureCode,
  aspectClass = 'aspect-[16/9]',
  items,
  hotspots,
  activeId,
  activeHotspotId,
  onSelect,
  onSelectHotspot,
  showImagePins = true,
}: EditorialPlateProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const normalizedItems: PlateInteractiveItem[] | undefined =
    items ??
    hotspots?.map((h) => ({
      id: h.id,
      label: h.label,
      title: h.title,
      metric: h.metric,
      detail: h.detail,
      xPct: h.xPct,
      yPct: h.yPct,
    }));

  const currentId = activeId ?? activeHotspotId ?? normalizedItems?.[0]?.id;
  const activeItem = normalizedItems?.find((item) => item.id === currentId) ?? normalizedItems?.[0];
  const activeIndex = normalizedItems
    ? Math.max(0, normalizedItems.findIndex((item) => item.id === activeItem?.id))
    : 0;

  const canZoomPoint =
    !customGraphic &&
    Boolean(src) &&
    !imgFailed &&
    activeItem?.xPct !== undefined &&
    activeItem?.yPct !== undefined;

  const zoomOrigin =
    activeItem?.xPct !== undefined && activeItem?.yPct !== undefined
      ? `${activeItem.xPct}% ${activeItem.yPct}%`
      : '50% 50%';

  const handleSelectItem = (item: PlateInteractiveItem) => {
    onSelect?.(item.id);
    if (onSelectHotspot && hotspots) {
      const match = hotspots.find((h) => h.id === item.id);
      if (match) onSelectHotspot(match);
    }
  };

  return (
    <figure className="mooc-card overflow-hidden">
      {/* TOP: Compact rounded pills side-by-side ABOVE the artwork + optional localized zoom toggle */}
      {normalizedItems && normalizedItems.length > 0 && (
        <div
          className="px-3 py-2.5 bg-[#F8F9FA] dark:bg-[#141D26] border-b border-[#E8EAED] dark:border-[#273443] flex flex-wrap items-center justify-between gap-2"
          role="group"
          aria-label={`Controles interativos de ${alt}`}
        >
          <div className="flex flex-wrap gap-1.5">
            {normalizedItems.map((item, idx) => {
              const isSelected = item.id === activeItem?.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectItem(item)}
                  aria-pressed={isSelected}
                  className={`px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-medium border transition-colors inline-flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#1A73E8] text-white border-[#1A73E8] shadow-2xs'
                      : 'bg-white dark:bg-[#1C2733] text-[#3C4043] dark:text-[#D5DEE6] border-[#DADCE0] dark:border-[#2E3C4C] hover:border-[#1A73E8] hover:text-[#1A73E8]'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-semibold ${
                      isSelected ? 'text-white/90' : 'text-[#1A73E8] dark:text-[#8AB4F8]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {canZoomPoint && (
            <button
              type="button"
              onClick={() => setZoomed((prev) => !prev)}
              aria-pressed={zoomed}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors shrink-0 ${
                zoomed
                  ? 'bg-[#E8F0FE] dark:bg-[#1E334D] text-[#174EA6] dark:text-[#8AB4F8] border-[#1A73E8]'
                  : 'bg-white dark:bg-[#1C2733] text-[#3C4043] dark:text-[#D5DEE6] border-[#DADCE0] dark:border-[#2E3C4C] hover:border-[#1A73E8] hover:text-[#1A73E8]'
              }`}
            >
              {zoomed ? (
                <>
                  <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Voltar zoom</span>
                </>
              ) : (
                <>
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ampliar ponto</span>
                </>
              )}
            </button>
          )}
        </div>
      )}

      {/* MIDDLE: Compact Viewport-Fitting Artwork Stage */}
      {customGraphic ? (
        <div className="relative w-full wc-plate-stage overflow-hidden px-1 py-1 sm:px-3 sm:py-2">
          <div className="max-w-[660px] mx-auto">{customGraphic}</div>
        </div>
      ) : (
        <div className="w-full wc-plate-stage px-2 py-2 sm:px-4 sm:py-3">
          <div
            className={`relative w-full max-w-[580px] mx-auto ${aspectClass} bg-white rounded-xl overflow-hidden`}
          >
            <div
              className="w-full h-full transition-transform duration-300 ease-out"
              style={{
                transformOrigin: zoomOrigin,
                transform: zoomed ? 'scale(1.85)' : 'scale(1)',
              }}
            >
              {src && !imgFailed ? (
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F8F9FA]">
                  <Compass className="w-7 h-7 text-[#1A73E8] mb-2" aria-hidden="true" />
                  <span className="text-sm font-medium text-[#1F1F1F]">{alt}</span>
                </div>
              )}

              {/* Translucent active viewfinder ring so underlying ink illustration remains 100% visible */}
              {showImagePins && normalizedItems && normalizedItems.some((i) => i.xPct !== undefined) && (
                <div className="absolute inset-0 pointer-events-none">
                  {normalizedItems.map((item, idx) => {
                    if (item.xPct === undefined || item.yPct === undefined) return null;
                    const isSelected = item.id === activeItem?.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectItem(item)}
                        style={{ left: `${item.xPct}%`, top: `${item.yPct}%` }}
                        aria-label={`Selecionar ${item.label}`}
                        aria-pressed={isSelected}
                        className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full font-mono font-semibold transition-all duration-150 ${
                          isSelected
                            ? zoomed
                              ? 'w-9 h-9 bg-transparent border border-dashed border-[#1A73E8]/75 z-20'
                              : 'w-8 h-8 sm:w-9 sm:h-9 bg-[#1A73E8]/10 border-2 border-[#1A73E8] ring-2 ring-white/80 z-20 shadow-xs'
                            : 'w-5 h-5 sm:w-6 sm:h-6 bg-white/88 text-[#1F1F1F] text-[9px] sm:text-[10px] border border-[#1A73E8]/60 hover:bg-[#E8F0FE] hover:text-[#174EA6] z-10'
                        }`}
                      >
                        {isSelected ? (
                          <span className="absolute -top-2 -right-2 px-1 min-w-[18px] h-[16px] rounded-full bg-[#1A73E8] text-white text-[9px] leading-[16px] text-center shadow-2xs">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        ) : (
                          String(idx + 1).padStart(2, '0')
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {zoomed && activeItem && (
              <div className="absolute bottom-2 left-2 z-30 pointer-events-none px-2.5 py-1 rounded-full bg-white/92 border border-[#C6DAF2] text-[10px] font-medium text-[#174EA6] shadow-2xs">
                Zoom 1,85× em {String(activeIndex + 1).padStart(2, '0')}. {activeItem.label}
              </div>
            )}
          </div>
        </div>
      )}

      {/* BOTTOM: Subtle watercolor-washed caption directly underneath the artwork */}
      {activeItem ? (
        <figcaption className="px-3.5 sm:px-5 py-3 border-t border-[#E8EAED] dark:border-[#273443] wc-wash-review space-y-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
              <span className="font-mono text-xs font-semibold text-[#1A73E8] dark:text-[#8AB4F8]">
                {String(activeIndex + 1).padStart(2, '0')}.
              </span>
              <span className="text-sm sm:text-base font-semibold text-[#1F1F1F] dark:text-[#EAECEF]">
                {activeItem.title}
              </span>
            </div>
            {figureCode && (
              <span className="font-mono text-[10px] sm:text-[11px] text-[#5F6368] dark:text-[#9AA7B5] tabular-nums shrink-0">
                {figureCode}
              </span>
            )}
          </div>

          {activeItem.metric && (
            <p className="text-[11px] sm:text-xs font-medium text-[#188038] dark:text-[#6DD58C]">
              {activeItem.metric}
            </p>
          )}

          <p className="text-xs sm:text-sm text-[#3C4043] dark:text-[#C4CFD9] leading-[1.48]">
            {activeItem.detail}
          </p>
        </figcaption>
      ) : (
        <figcaption className="px-3.5 sm:px-5 py-2.5 border-t border-[#E8EAED] dark:border-[#273443] wc-wash-review flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#5F6368] dark:text-[#9AA7B5]">
          <span>{caption}</span>
          {figureCode && (
            <span className="font-mono text-[11px] text-[#5F6368] dark:text-[#9AA7B5] tabular-nums shrink-0">
              {figureCode}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
