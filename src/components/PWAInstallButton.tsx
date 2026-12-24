import { useEffect, useState } from 'react';
import { CheckCircle2, Download, Share2, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'card';
}

export function PWAInstallButton({ variant = 'header' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (!showGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGuide]);

  const handleClick = async () => {
    if (isInstallable) {
      const outcome = await install();
      if (outcome === 'unavailable') {
        setShowGuide(true);
      }
      return;
    }
    setShowGuide(true);
  };

  if (variant === 'header') {
    if (isInstalled) return null;
    return (
      <>
        <button
          type="button"
          onClick={() => void handleClick()}
          aria-label="Installer l’application Radar Match"
          title="Installer l’application"
          className="px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 border bg-blue-600 dark:bg-blue-500 text-white border-blue-600 dark:border-blue-500 hover:bg-blue-500 shadow-xs"
        >
          <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Installer</span>
        </button>

        {showGuide && (
          <InstallGuideModal
            isIOS={isIOS}
            onClose={() => setShowGuide(false)}
          />
        )}
      </>
    );
  }

  return (
    <>
      <div className="bg-white dark:bg-[#0B172E] border border-blue-100 dark:border-blue-500/20 rounded-2xl p-5 sm:p-6 space-y-3 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-600 dark:text-sky-400 flex items-center justify-center shrink-0">
              {isInstalled ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500" aria-hidden="true" />
              ) : (
                <Smartphone className="w-5 h-5" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {isInstalled ? 'Application installée' : 'Installer l’application'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isInstalled
                  ? 'Radar Match est déjà installée sur cet appareil.'
                  : 'Ajoutez Radar Match sur votre écran d’accueil pour un accès rapide.'}
              </p>
            </div>
          </div>

          {!isInstalled && (
            <button
              type="button"
              onClick={() => void handleClick()}
              className="min-h-[42px] px-4 py-2 text-xs font-bold rounded-xl bg-blue-600 dark:bg-blue-500 text-white hover:bg-blue-500 inline-flex items-center justify-center gap-2 shrink-0 transition-colors shadow-xs"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Installer l’application</span>
            </button>
          )}
        </div>
      </div>

      {showGuide && (
        <InstallGuideModal
          isIOS={isIOS}
          onClose={() => setShowGuide(false)}
        />
      )}
    </>
  );
}

function InstallGuideModal({
  isIOS,
  onClose,
}: {
  isIOS: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-install-guide-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#0B172E] border border-blue-200 dark:border-blue-500/30 p-5 sm:p-6 space-y-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Smartphone className="w-5 h-5 text-blue-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
            <h3
              id="pwa-install-guide-title"
              className="font-display text-base font-bold text-slate-900 dark:text-white"
            >
              Installer Radar Match
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {isIOS ? (
          <ol className="space-y-2.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed list-decimal list-inside">
            <li>
              Appuyez sur le bouton{' '}
              <span className="inline-flex items-center gap-1 font-semibold text-blue-700 dark:text-sky-300">
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                Partager
              </span>{' '}
              en bas de Safari.
            </li>
            <li>
              Faites défiler et appuyez sur <strong>Sur l’écran d’accueil</strong>.
            </li>
            <li>
              Appuyez sur <strong>Ajouter</strong> pour ouvrir Radar Match comme une vraie application.
            </li>
          </ol>
        ) : (
          <ol className="space-y-2.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed list-decimal list-inside">
            <li>
              Ouvrez le menu <strong>⋮</strong> (en haut à droite de Chrome / Edge).
            </li>
            <li>
              Sélectionnez <strong>Installer l’application</strong> ou{' '}
              <strong>Ajouter à l’écran d’accueil</strong>.
            </li>
            <li>
              Confirmez pour lancer Radar Match en plein écran et plus rapidement.
            </li>
          </ol>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[42px] rounded-xl bg-blue-600 dark:bg-blue-500 text-white text-xs font-bold hover:bg-blue-500 transition-colors"
        >
          Compris
        </button>
      </div>
    </div>
  );
}
