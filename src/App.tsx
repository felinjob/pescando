import { useEffect, useState } from 'react';
import { BookOpen, Moon, Sun } from 'lucide-react';
import { CourseProvider, useCourse } from './context/CourseContext';
import { TopNav, type AppView } from './components/TopNav';
import { HomeView } from './components/HomeView';
import { ChapterView } from './components/ChapterView';
import { AppsHubView } from './components/AppsHubView';
import { SpeciesEncyclopediaView } from './components/SpeciesEncyclopediaView';
import { FinalExamView } from './components/FinalExamView';
import { DashboardView } from './components/DashboardView';
import { PocketFieldGuideModal } from './components/PocketFieldGuideModal';
import { OfflineIndicator, PWAInstallButton } from './components/PWAControls';
import { COURSE_CHAPTERS } from './data/courseContent';

const THEME_STORAGE_KEY = 'aprendendo_pescar_theme_v1';

function AppShell() {
  const { isSyncing } = useCourse();
  const [activeView, setActiveView] = useState<AppView>('home');
  const [activeChapterId, setActiveChapterId] = useState<string>(COURSE_CHAPTERS[0].id);
  const [pocketGuideOpen, setPocketGuideOpen] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeView, activeChapterId]);

  const handleOpenChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    setActiveView('chapter');
  };

  const handleNavigate = (view: AppView) => {
    setActiveView(view === 'certificates' ? 'dashboard' : view);
  };

  const activeChapter =
    COURSE_CHAPTERS.find((c) => c.id === activeChapterId) ?? COURSE_CHAPTERS[0];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#111921] text-[#1F1F1F] dark:text-[#EAECEF] transition-colors">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#1A73E8] focus:text-white focus:text-xs focus:font-semibold focus:shadow-md"
      >
        Pular para o conteúdo principal
      </a>

      <TopNav
        activeView={activeView}
        activeChapterId={activeChapterId}
        onNavigate={handleNavigate}
        onOpenChapter={handleOpenChapter}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 pb-24 lg:pb-12 outline-none">
        {isSyncing && (
          <div role="status" aria-live="polite" className="max-w-5xl mx-auto px-4 sm:px-6 pt-3">
            <p className="text-xs text-[#5F6368] dark:text-[#9AA7B5]">
              Sincronizando progresso da conta...
            </p>
          </div>
        )}

        {activeView === 'home' && (
          <HomeView
            onOpenChapter={handleOpenChapter}
            onNavigate={handleNavigate}
            onOpenPocketGuide={() => setPocketGuideOpen(true)}
          />
        )}

        {activeView === 'chapter' && (
          <ChapterView
            chapter={activeChapter}
            onOpenChapter={handleOpenChapter}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'apps' && (
          <AppsHubView onNavigate={handleNavigate} onOpenChapter={handleOpenChapter} />
        )}

        {activeView === 'species' && (
          <SpeciesEncyclopediaView onNavigate={handleNavigate} />
        )}

        {activeView === 'exam' && (
          <FinalExamView
            onOpenCertificates={() => handleNavigate('dashboard')}
            onOpenChapter={handleOpenChapter}
            onNavigate={handleNavigate}
          />
        )}

        {(activeView === 'dashboard' || activeView === 'certificates') && (
          <DashboardView
            onOpenChapter={handleOpenChapter}
            onNavigate={handleNavigate}
            onOpenPocketGuide={() => setPocketGuideOpen(true)}
          />
        )}
      </main>

      <PocketFieldGuideModal
        open={pocketGuideOpen}
        onClose={() => setPocketGuideOpen(false)}
      />

      <OfflineIndicator />

      {/* Clean minimalist MOOC.fi footer + discreet utility controls + darkmode.id signature at the very bottom */}
      <footer className="no-print border-t border-[#E8EAED] dark:border-[#243242] bg-[#F8F9FA] dark:bg-[#141D26] mt-auto pb-20 lg:pb-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-7 flex flex-col gap-5 text-xs text-[#5F6368] dark:text-[#9AA7B5]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <p className="font-semibold text-sm text-[#1F1F1F] dark:text-[#EAECEF]">
                Aprendendo a Pescar · A Arte da Pesca: Tratado das Águas
              </p>
              <p className="leading-relaxed">
                Curso aberto e gratuito em 4 trilhas e 9 capítulos ilustrados em aquarela, com 9 laboratórios interativos, 47 espécies brasileiras auditadas (legislação 2026), regras IGFA e diploma oficial.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 font-medium shrink-0">
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className="hover:text-[#1A73E8] dark:hover:text-[#8AB4F8] transition-colors"
              >
                Curso
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('apps')}
                className="hover:text-[#1A73E8] dark:hover:text-[#8AB4F8] transition-colors"
              >
                Apps e Simuladores
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('species')}
                className="hover:text-[#1A73E8] dark:hover:text-[#8AB4F8] transition-colors"
              >
                Guia de Espécies
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('dashboard')}
                className="hover:text-[#1A73E8] dark:hover:text-[#8AB4F8] transition-colors"
              >
                Progresso e Diploma
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E8EAED] dark:border-[#243242] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPocketGuideOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] text-[#1F1F1F] dark:text-[#EAECEF] hover:border-[#1A73E8] hover:text-[#1A73E8] transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#1A73E8]" aria-hidden="true" />
                <span>Guia de Bolso (1 pág.)</span>
              </button>
              <PWAInstallButton variant="subtle" />
            </div>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-pressed={darkMode}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] text-[#3C4043] dark:text-[#EAECEF] hover:border-[#1A73E8] transition-colors"
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#F6C86E]" aria-hidden="true" />
                  <span>Modo claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#5F6368]" aria-hidden="true" />
                  <span>Modo escuro</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="border-t border-[#E8EAED] dark:border-[#243242] bg-white/70 dark:bg-[#111921]/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 text-center">
            <p className="text-[11px] text-[#5F6368] dark:text-[#9AA7B5]">
              desenvolvido por{' '}
              <a
                href="https://darkmode.id"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1F1F1F] dark:text-[#EAECEF] hover:text-[#1A73E8] underline decoration-[#DADCE0] dark:decoration-[#3A4A5A] underline-offset-2 transition-colors"
              >
                darkmode.id
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <CourseProvider>
      <AppShell />
    </CourseProvider>
  );
}
