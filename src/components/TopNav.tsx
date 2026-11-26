import {
  Anchor,
  BookOpen,
  Calculator,
  Fish,
  LogIn,
  LogOut,
} from 'lucide-react';
import { useCourse } from '../context/CourseContext';

export type AppView =
  | 'home'
  | 'chapter'
  | 'apps'
  | 'species'
  | 'exam'
  | 'dashboard'
  | 'certificates';

interface TopNavProps {
  activeView: AppView;
  activeChapterId: string | null;
  onNavigate: (view: AppView) => void;
  onOpenChapter: (chapterId: string) => void;
}

export function TopNav({ activeView, onNavigate }: TopNavProps) {
  const { user, signInWithGoogle, signOut } = useCourse();

  const navItems: Array<{
    id: AppView;
    label: string;
    mobileLabel: string;
    icon: typeof BookOpen;
  }> = [
    { id: 'home', label: 'Curso', mobileLabel: 'Curso', icon: BookOpen },
    { id: 'apps', label: 'Apps e Simuladores', mobileLabel: 'Apps', icon: Calculator },
    { id: 'species', label: 'Guia de Espécies', mobileLabel: 'Espécies', icon: Fish },
    { id: 'dashboard', label: 'Progresso e Diploma', mobileLabel: 'Progresso', icon: Anchor },
  ];

  const isNavItemActive = (itemId: AppView) => {
    if (itemId === 'home') return activeView === 'home' || activeView === 'chapter';
    if (itemId === 'dashboard') {
      return activeView === 'dashboard' || activeView === 'certificates' || activeView === 'exam';
    }
    return activeView === itemId;
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#111921]/95 backdrop-blur-sm border-b border-[#E8EAED] dark:border-[#243242]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-editorial font-bold text-base sm:text-lg tracking-tight text-[#1F1F1F] dark:text-[#EAECEF] hover:text-[#1A73E8] dark:hover:text-[#8AB4F8] transition-colors whitespace-nowrap shrink-0"
          >
            Aprendendo a Pescar
          </button>

          {/* Zone 2: 4 Clean Single-Line Text Navigation Links */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = isNavItemActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'text-[#174EA6] dark:text-[#8AB4F8] border-[#1A73E8] dark:border-[#8AB4F8]'
                      : 'text-[#5F6368] dark:text-[#A8B5C2] border-transparent hover:text-[#1F1F1F] dark:hover:text-[#EAECEF]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Auth Action */}
          <div className="flex items-center gap-2 shrink-0">
            {user ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  aria-label="Abrir seu progresso"
                  className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] hover:bg-[#F8F9FA] dark:hover:bg-[#1F2C38] text-xs font-medium text-[#1F1F1F] dark:text-[#EAECEF] transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="w-6 h-6 rounded-full bg-[#E8F0FE] dark:bg-[#1E334D] text-[#174EA6] dark:text-[#8AB4F8] flex items-center justify-center text-[11px] font-semibold">
                    {(user.displayName || user.email || 'A').charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-[90px] sm:max-w-[120px] truncate">
                    {user.displayName?.split(' ')[0] || 'Aluno'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  aria-label="Sair da conta Google"
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] text-xs font-medium text-[#5F6368] dark:text-[#A8B5C2] hover:text-[#1F1F1F] dark:hover:text-[#EAECEF] hover:bg-[#F8F9FA] transition-colors whitespace-nowrap shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Sair</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-lg text-xs font-medium bg-[#1F1F1F] dark:bg-[#1A73E8] text-white hover:bg-[#3C4043] dark:hover:bg-[#1557B0] transition-colors whitespace-nowrap shrink-0"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="sm:hidden">Entrar</span>
                <span className="hidden sm:inline">Entrar com Google</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar (< lg): 4 clean tabs within 15% mobile sticky cap */}
      <nav
        aria-label="Navegação móvel"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#111921]/95 backdrop-blur-md border-t border-[#E8EAED] dark:border-[#243242] px-2 pt-1 pb-[max(0.35rem,env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-4 gap-1 max-w-md mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = isNavItemActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 py-1 rounded-xl transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#1A73E8] dark:text-[#8AB4F8]'
                    : 'text-[#5F6368] dark:text-[#9AA7B5] hover:text-[#1F1F1F] dark:hover:text-[#EAECEF]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span className="text-[11px] font-medium leading-tight">{item.mobileLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
