import { useEffect } from 'react';
import { type PortfolioItem } from '../data/samaBinaData';
import { ResilientImage } from './ResilientImage';

interface PortfolioLightboxProps {
  item: PortfolioItem | null;
  items: PortfolioItem[];
  onClose: () => void;
  onNavigate: (item: PortfolioItem) => void;
}

export function PortfolioLightbox({
  item,
  items,
  onClose,
  onNavigate,
}: PortfolioLightboxProps) {
  useEffect(() => {
    if (!item) return;
    const currentIndex = items.findIndex((entry) => entry.id === item.id);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        const nextIdx = (currentIndex + 1) % items.length;
        onNavigate(items[nextIdx]);
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        const prevIdx = (currentIndex - 1 + items.length) % items.length;
        onNavigate(items[prevIdx]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [item, items, onClose, onNavigate]);

  if (!item) return null;

  const currentIndex = items.findIndex((entry) => entry.id === item.id);
  const hasMultiple = items.length > 1;

  const goPrev = () => {
    if (!hasMultiple) return;
    const prevIdx = (currentIndex - 1 + items.length) % items.length;
    onNavigate(items[prevIdx]);
  };

  const goNext = () => {
    if (!hasMultiple) return;
    const nextIdx = (currentIndex + 1) % items.length;
    onNavigate(items[nextIdx]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-light-scrim/85"
        aria-hidden="true"
      />
      <div className="relative bg-light-surface border border-light-outline-variant rounded-sm max-w-4xl w-full overflow-hidden z-10 flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-light-outline-variant gap-4">
          <div className="flex flex-col min-w-0">
            <h3
              id="lightbox-title"
              className="font-headline text-title-lg text-light-on-surface truncate"
            >
              {item.title}
            </h3>
            <span className="font-label text-label-sm text-light-on-surface-variant truncate">
              {item.caption}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Image précédente"
                  className="inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant bg-light-surface text-light-primary rounded-sm hover:bg-light-surface-container-low cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    chevron_left
                  </span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Image suivante"
                  className="inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant bg-light-surface text-light-primary rounded-sm hover:bg-light-surface-container-low cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l'image"
              className="inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant bg-light-surface text-light-primary rounded-sm hover:bg-light-surface-container-low cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        <div className="bg-light-surface-container-high max-h-[75vh] overflow-hidden flex items-center justify-center">
          <ResilientImage
            src={item.image}
            alt={item.title}
            className="w-full h-full max-h-[75vh] object-contain"
            fallbackLabel={item.title}
          />
        </div>
      </div>
    </div>
  );
}
