import { useEffect } from 'react';
import { type ExpertiseItem } from '../data/samaBinaData';

interface ExpertiseModalProps {
  expertise: ExpertiseItem | null;
  onClose: () => void;
  onRequestQuote: (projectType: string) => void;
}

export function ExpertiseModal({
  expertise,
  onClose,
  onRequestQuote,
}: ExpertiseModalProps) {
  useEffect(() => {
    if (!expertise) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [expertise, onClose]);

  if (!expertise) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-exp-title"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-light-scrim/65"
        aria-hidden="true"
      />
      <div className="relative bg-light-surface border border-light-outline-variant rounded-sm max-w-xl w-full p-6 lg:p-8 flex flex-col gap-5 z-10 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-primary uppercase">
              {expertise.code}
            </span>
            <h3 id="modal-exp-title" className="font-headline text-headline-sm text-light-on-surface">
              {expertise.modalTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer les détails"
            className="inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant bg-light-surface text-light-primary rounded-sm hover:bg-light-surface-container-low cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-body text-body-md text-light-on-surface">
          {expertise.modalItems.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 bg-light-surface-container-low border border-light-outline-variant px-3 py-2 rounded-sm"
            >
              <span className="w-1.5 h-1.5 bg-light-secondary shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-light-outline-variant flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center border border-light-outline-variant bg-light-surface text-light-on-surface px-4 py-2.5 rounded-sm font-headline text-label-lg hover:bg-light-surface-container-low cursor-pointer"
          >
            Fermer
          </button>
          <button
            type="button"
            onClick={() => onRequestQuote(expertise.defaultProjectType)}
            className="inline-flex items-center justify-center gap-2 bg-light-secondary text-light-on-secondary px-5 py-2.5 rounded-sm font-headline text-label-lg hover:bg-light-secondary-container cursor-pointer"
          >
            <span>Demander un devis</span>
          </button>
        </div>
      </div>
    </div>
  );
}
