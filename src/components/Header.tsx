import { useEffect, useState } from 'react';
import { CONTACT_INFO, IMAGES, NAV_LINKS } from '../data/samaBinaData';
import { ResilientImage } from './ResilientImage';

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 lg:gap-8">
          <a
            href="#accueil"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <div className="h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14 bg-light-surface border border-light-outline-variant rounded-sm p-0.5 sm:p-1 flex items-center justify-center shrink-0">
              <ResilientImage
                src={IMAGES.logo}
                alt="Logo officiel E.U.R.L SAMA BINA"
                className="h-full w-full object-contain"
                fallbackLabel="SB"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-light-primary leading-tight whitespace-nowrap shrink-0">
                <span className="sm:hidden">SAMA BINA</span>
                <span className="hidden sm:inline">E.U.R.L SAMA BINA</span>
              </span>
              <span className="hidden sm:block xl:hidden font-label text-label-sm text-light-on-surface-variant uppercase whitespace-nowrap shrink-0">
                Étude &amp; Réalisation
              </span>
              <span className="hidden xl:block font-label text-label-sm text-light-on-surface-variant uppercase whitespace-nowrap shrink-0">
                Étude &amp; Réalisation
              </span>
            </div>
          </a>

          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-6 xl:gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-headline text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href="#devis"
              className="sm:hidden inline-flex items-center justify-center bg-light-secondary text-light-on-secondary px-3 py-2 rounded-sm font-headline text-label-lg whitespace-nowrap shrink-0"
            >
              Devis
            </a>
            <a
              href="#devis"
              className="hidden sm:inline-flex items-center justify-center gap-2 bg-light-secondary text-light-on-secondary px-4 lg:px-6 py-2.5 lg:py-3 rounded-sm font-headline text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
            >
              <span>Demander un devis</span>
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={drawerOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant bg-light-surface text-light-primary rounded-sm hover:bg-light-surface-container-low transition-colors"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
        >
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-light-scrim/60"
            aria-hidden="true"
          />
          <div className="fixed right-0 top-0 bottom-0 w-72 sm:w-80 max-w-full bg-light-surface border-l border-light-outline-variant p-5 sm:p-6 flex flex-col justify-between shadow-xl">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
                <span className="font-headline text-title-md text-light-primary">
                  E.U.R.L SAMA BINA
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Fermer le menu"
                  className="inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant bg-light-surface text-light-primary rounded-sm hover:bg-light-surface-container-low"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <nav className="flex flex-col gap-3 sm:gap-4" aria-label="Menu mobile">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className="font-headline text-title-md sm:text-title-lg text-light-on-surface hover:text-light-primary py-1.5 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
            <div className="flex flex-col gap-2.5 pt-5 border-t border-light-outline-variant">
              <a
                href="#devis"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center justify-center gap-2 bg-light-secondary text-light-on-secondary px-5 py-3 rounded-sm font-headline text-label-lg hover:bg-light-secondary-container transition-colors"
              >
                <span>Demander un devis</span>
              </a>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-5 py-3 rounded-sm font-headline text-label-lg hover:bg-light-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp Direct</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
