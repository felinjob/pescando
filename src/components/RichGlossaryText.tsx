import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { tokenizeWithGlossary, type GlossaryTermEntry } from '../lib/glossaryTerms';

const POPOVER_EVENT = 'aprendendo-pescar:glossary-open';

interface ActivePopover {
  entry: GlossaryTermEntry;
  anchorRect: DOMRect;
  instanceId: string;
}

interface RichGlossaryTextProps {
  text: string;
  maxHighlights?: number;
}

/**
 * Renders prose with subtly underlined technical terms.
 * Clicking any highlighted term opens a crisp mobile-keyboard-style popup bubble
 * right above (or below) the word, dismissed by clicking/tapping anywhere else or pressing Escape.
 */
export function RichGlossaryText({ text, maxHighlights = 6 }: RichGlossaryTextProps) {
  const tokens = useMemo(
    () => tokenizeWithGlossary(text, maxHighlights),
    [text, maxHighlights]
  );
  const blockId = useId();
  const [active, setActive] = useState<ActivePopover | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  // Close when another glossary term anywhere on the page opens
  useEffect(() => {
    const onOtherOpen = (ev: Event) => {
      const custom = ev as CustomEvent<string>;
      if (active && custom.detail !== active.instanceId) {
        setActive(null);
      }
    };
    window.addEventListener(POPOVER_EVENT, onOtherOpen);
    return () => window.removeEventListener(POPOVER_EVENT, onOtherOpen);
  }, [active]);

  // Dismiss on any outside click/tap, scroll, resize, or Escape key
  useEffect(() => {
    if (!active) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && popoverRef.current?.contains(target)) {
        // Clicking inside the popup itself also dismisses cleanly if user taps it
        setActive(null);
        return;
      }
      if (target?.closest(`[data-glossary-btn="${active.instanceId}"]`)) {
        return;
      }
      setActive(null);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActive(null);
      }
    };

    const handleScrollOrResize = () => {
      setActive(null);
    };

    document.addEventListener('pointerdown', handlePointerDown, true);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [active]);

  const handleToggleTerm = (
    entry: GlossaryTermEntry,
    instanceId: string,
    buttonEl: HTMLButtonElement
  ) => {
    if (active?.instanceId === instanceId) {
      setActive(null);
      return;
    }
    window.dispatchEvent(new CustomEvent(POPOVER_EVENT, { detail: instanceId }));
    setActive({
      entry,
      anchorRect: buttonEl.getBoundingClientRect(),
      instanceId,
    });
  };

  // Compute clamped viewport coordinates for the floating keyboard-style key bubble
  const popoverStyle = useMemo(() => {
    if (!active || typeof window === 'undefined') return null;

    const vw = window.innerWidth;
    const bubbleWidth = Math.min(300, vw - 24);
    const centerX = active.anchorRect.left + active.anchorRect.width / 2;
    const rawLeft = centerX - bubbleWidth / 2;
    const clampedLeft = Math.max(12, Math.min(vw - bubbleWidth - 12, rawLeft));
    const caretOffsetPx = Math.max(
      18,
      Math.min(bubbleWidth - 18, centerX - clampedLeft)
    );

    const placeAbove = active.anchorRect.top > 160;
    const topPx = placeAbove
      ? active.anchorRect.top - 10
      : active.anchorRect.bottom + 10;

    return {
      width: bubbleWidth,
      left: clampedLeft,
      top: topPx,
      placeAbove,
      caretOffsetPx,
    };
  }, [active]);

  return (
    <>
      {tokens.map((token, idx) => {
        if (token.type === 'text') {
          return <span key={idx}>{token.value}</span>;
        }

        const instanceId = `${blockId}-${token.entry.id}-${idx}`;
        const isOpen = active?.instanceId === instanceId;

        return (
          <button
            key={instanceId}
            type="button"
            data-glossary-btn={instanceId}
            aria-expanded={isOpen}
            aria-describedby={isOpen ? `glossary-tip-${instanceId}` : undefined}
            onClick={(e) => {
              e.stopPropagation();
              handleToggleTerm(token.entry, instanceId, e.currentTarget);
            }}
            className={`glossary-term-trigger inline font-medium rounded-[4px] px-0.5 -mx-0.5 border-b border-dotted transition-colors align-baseline ${
              isOpen
                ? 'bg-[#E8F0FE] dark:bg-[#1E3B5A] border-[#1A73E8] text-[#174EA6] dark:text-[#A8CCFA]'
                : 'border-[#1A73E8]/65 dark:border-[#8AB4F8]/65 text-[#174EA6] dark:text-[#8AB4F8] hover:bg-[#E8F0FE]/70 dark:hover:bg-[#1E334D]/75'
            }`}
          >
            {token.value}
          </button>
        );
      })}

      {active &&
        popoverStyle &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popoverRef}
            id={`glossary-tip-${active.instanceId}`}
            role="tooltip"
            aria-live="polite"
            style={{
              position: 'fixed',
              left: `${popoverStyle.left}px`,
              top: `${popoverStyle.top}px`,
              width: `${popoverStyle.width}px`,
              transform: popoverStyle.placeAbove ? 'translateY(-100%)' : 'translateY(0)',
              zIndex: 70,
            }}
            className="glossary-kbd-bubble rounded-2xl bg-[#1C2530] dark:bg-[#F3F7FB] text-white dark:text-[#141E28] shadow-xl border border-white/15 dark:border-[#C6DAF2] px-3.5 py-3 text-left select-none cursor-pointer"
          >
            {/* Subtle mobile-keyboard-key stem caret pointing to the tapped word */}
            <span
              aria-hidden="true"
              style={{ left: `${popoverStyle.caretOffsetPx}px` }}
              className={`absolute -translate-x-1/2 w-3 h-3 rotate-45 bg-[#1C2530] dark:bg-[#F3F7FB] border-white/15 dark:border-[#C6DAF2] ${
                popoverStyle.placeAbove
                  ? '-bottom-1.5 border-r border-b'
                  : '-top-1.5 border-l border-t'
              }`}
            />
            <div className="relative flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-bold tracking-tight text-white dark:text-[#111A24]">
                {active.entry.term}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/15 dark:bg-[#DCE9F8] text-[#A8CCFA] dark:text-[#174EA6] shrink-0">
                {active.entry.category}
              </span>
            </div>
            <p className="relative text-xs leading-relaxed text-[#E3EAF2] dark:text-[#2C3640]">
              {active.entry.shortDef}
            </p>
            <p className="relative mt-1.5 text-[10px] text-[#9EB2C6] dark:text-[#5F6368]">
              Toque em qualquer lugar para fechar
            </p>
          </div>,
          document.body
        )}
    </>
  );
}
