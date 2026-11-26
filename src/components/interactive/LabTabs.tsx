export interface LabTabItem {
  id: string;
  label: string;
}

interface LabTabsProps {
  tabs: LabTabItem[];
  activeId: string;
  onChange: (id: string) => void;
  ariaLabel?: string;
}

/**
 * Responsive wrapped segmented tab bar for chapter interactive laboratories.
 * Uses flex-wrap so zero buttons ever clip off the right edge on narrow mobile viewports.
 */
export function LabTabs({
  tabs,
  activeId,
  onChange,
  ariaLabel = 'Ferramentas da prática interativa',
}: LabTabsProps) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex flex-wrap items-center gap-1.5"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors whitespace-nowrap ${
              isActive
                ? 'bg-[#1A73E8] text-white border-[#1A73E8] shadow-2xs'
                : 'bg-white dark:bg-[#18222C] text-[#3C4043] dark:text-[#C9D3DE] border-[#DADCE0] dark:border-[#2E3C4C] hover:border-[#1A73E8] hover:text-[#1A73E8]'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
