import {
  Anchor,
  BookOpen,
  Compass,
  Fish,
  LogIn,
  LogOut,
} from 'lucide-react';
import { useCourse } from '../context/CourseContext';

export type AppView = 'home' | 'chapter' | 'species' | 'exam' | 'dashboard' | 'certificates';

interface TopNavProps {
  activeView: AppView;
  activeChapterId: string | null;
  onNavigate: (view: AppView) => void;
  onOpenChapter: (chapterId: string) => void;
}

export function TopNav({ activeView, onNavigate }: TopNavProps) {
  const { user, signInWithGoogle, signOut, summary } = useCourse();

  const navItems: Array<{ id: AppView; label: string; mobileLabel: string; icon: typeof BookOpen }> = [
    { id: 'home', label: 'Curso', mobileLabel: 'Curso', icon: BookOpen },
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
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2.5">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 sm:gap-2.5 text-left group shrink-0 min-w-0"
          >
            <span className="w-8 h-8 rounded-full bg-[#1A73E8] text-white flex items-center justify-center shrink-0">
              <Compass className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight min-w-0">
              <span className="font-semibold text-sm sm:text-base text-[#1F1F1F] dark:text-[#EAECEF] group-hover:text-[#1A73E8] dark:group-hover:text-[#8AB4F8] transition-colors truncate">
                Aprendendo a Pescar
              </span>
              <span className="text-[11px] text-[#5F6368] dark:text-[#9AA7B5] hidden sm:inline">
                Curso aberto · {summary.completedChapters}/{summary.totalChapters} módulos
              </span>
            </span>
          </button>

          {/* Desktop Center Navigation (3 clean items, NO Prova Final link) */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = isNavItemActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E8F0FE] dark:bg-[#1E334D] text-[#174EA6] dark:text-[#8AB4F8]'
                      : 'text-[#5F6368] dark:text-[#A8B5C2] hover:text-[#1F1F1F] dark:hover:text-[#EAECEF] hover:bg-[#F1F3F4] dark:hover:bg-[#1C2733]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Auth Action (compact on 390px mobile, full label on sm+) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {user ? (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  aria-label="Abrir seu progresso"
                  className="inline-flex items-center gap-1.5 sm:gap-2 pl-1 pr-2.5 sm:pl-1.5 sm:pr-3 py-1 rounded-full border border-[#DADCE0] bg-white hover:bg-[#F8F9FA] text-xs font-medium text-[#1F1F1F] transition-colors"
                >
                  <span className="w-6 h-6 rounded-full bg-[#E8F0FE] text-[#174EA6] flex items-center justify-center text-[11px] font-semibold">
                    {(user.displayName || user.email || 'A').charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-[78px] sm:max-w-[110px] truncate">
                    {user.displayName?.split(' ')[0] || 'Aluno'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  aria-label="Sair da conta Google"
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border border-[#DADCE0] bg-white text-xs font-medium text-[#5F6368] hover:text-[#1F1F1F] hover:bg-[#F8F9FA] transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Sair</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-medium bg-[#1F1F1F] text-white hover:bg-[#3C4043] transition-colors whitespace-nowrap"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="sm:hidden">Entrar</span>
                <span className="hidden sm:inline">Entrar com Google</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar (< lg): 3 clean roomy tabs */}
      <nav
        aria-label="Navegação móvel"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#111921]/95 backdrop-blur-md border-t border-[#E8EAED] dark:border-[#243242] px-3 pt-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-3 gap-1 max-w-sm mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = isNavItemActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 py-1 rounded-xl transition-colors ${
                  isActive
                    ? 'text-[#1A73E8] dark:text-[#8AB4F8]'
                    : 'text-[#5F6368] dark:text-[#9AA7B5] hover:text-[#1F1F1F] dark:hover:text-[#EAECEF]'
                }`}
              >
                <span
                  className={`px-4 py-0.5 rounded-full transition-colors ${
                    isActive ? 'bg-[#E8F0FE] dark:bg-[#1E334D]' : ''
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-medium leading-tight">{item.mobileLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
