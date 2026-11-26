import { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'hero' | 'subtle';
}

export function PWAInstallButton({ variant = 'subtle' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  const baseClass =
    variant === 'hero'
      ? 'inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium bg-white/15 hover:bg-white/25 text-white border border-white/25 transition-colors'
      : 'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] text-[#1F1F1F] dark:text-[#EAECEF] hover:border-[#1A73E8] hover:text-[#1A73E8] transition-colors';

  if (isInstallable) {
    return (
      <button type="button" onClick={() => void install()} className={baseClass}>
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Instalar para ler offline</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button type="button" onClick={() => setShowGuide(true)} className={baseClass}>
          <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Salvar na tela inicial</span>
        </button>

        {showGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-pwa-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
            onClick={() => setShowGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#18222C] border border-[#DADCE0] dark:border-[#2E3C4C] p-6 shadow-xl space-y-4 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 id="ios-pwa-title" className="text-base font-bold text-[#1F1F1F] dark:text-[#EAECEF]">
                  Ler offline no iPhone ou iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Fechar instruções"
                  className="p-1 rounded-full text-[#5F6368] hover:bg-[#F1F3F4] dark:hover:bg-[#243242]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <ol className="text-sm text-[#3C4043] dark:text-[#C9D3DE] space-y-2 list-decimal pl-5 leading-[1.5]">
                <li>
                  Toque no botão <strong>Compartilhar</strong> na barra do Safari.
                </li>
                <li>
                  Role a lista e escolha <strong>Adicionar à Tela de Início</strong>.
                </li>
                <li>
                  Pronto: o curso abre como aplicativo e funciona mesmo sem sinal no rio ou no mar.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-full py-2 rounded-full text-xs font-medium bg-[#1A73E8] text-white hover:bg-[#1557B0] transition-colors"
              >
                Entendi
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="no-print fixed bottom-20 lg:bottom-5 left-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#1F1F1F] text-white px-3.5 py-2 text-xs font-medium shadow-lg border border-white/15"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#F9AB00]" aria-hidden="true" />
      <span>Modo offline ativo: aulas e pranchas em cache disponíveis</span>
    </div>
  );
}
