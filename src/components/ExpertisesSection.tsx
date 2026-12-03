import { EXPERTISES, type ExpertiseItem } from '../data/samaBinaData';
import { ResilientImage } from './ResilientImage';

interface ExpertisesSectionProps {
  onSelectExpertise: (expertise: ExpertiseItem) => void;
}

export function ExpertisesSection({ onSelectExpertise }: ExpertisesSectionProps) {
  return (
    <section
      id="expertises"
      className="bg-light-background py-section-sm md:py-section-md lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 lg:gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-end">
          <div className="lg:col-span-7 flex flex-col gap-2 sm:gap-3">
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block w-6 h-0.5 bg-light-secondary" />
              <span className="font-label text-label-sm sm:text-label-md text-light-primary uppercase">
                NOS DOMAINES D&apos;EXPERTISE
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface text-balance">
              Des compétences complémentaires pour une prise en charge globale.
            </h2>
          </div>
          <div className="hidden lg:block lg:col-span-5">
            <p className="font-body text-body-md text-light-on-surface-variant">
              De l&apos;ingénierie de conception aux finitions extérieures, chaque pôle technique
              collabore sous une même direction.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 items-stretch">
          {EXPERTISES.map((item) =>
            item.wide ? (
              <article
                key={item.id}
                className="md:col-span-2 bg-light-surface border border-light-outline-variant rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 h-full"
              >
                <div className="md:col-span-6 overflow-hidden bg-light-surface-container-high aspect-[16/10] md:aspect-auto md:min-h-64">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel={item.shortTitle}
                  />
                </div>
                <div className="md:col-span-6 flex flex-col justify-between">
                  <div className="p-4 sm:p-5 lg:p-6 flex flex-col gap-2.5 sm:gap-3">
                    <span className="font-label text-label-sm sm:text-label-md text-light-primary uppercase">
                      {item.code}
                    </span>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant">
                      {item.summary}
                    </p>
                  </div>
                  <footer className="px-4 sm:px-5 lg:px-6 py-3.5 sm:py-4 border-t border-light-outline-variant bg-light-surface-container-low/50">
                    <button
                      type="button"
                      onClick={() => onSelectExpertise(item)}
                      className="inline-flex items-center gap-2 font-headline text-label-lg text-light-primary hover:text-light-primary-container transition-colors duration-state-change cursor-pointer"
                    >
                      <span>Détails des prestations</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </footer>
                </div>
              </article>
            ) : (
              <article
                key={item.id}
                className="bg-light-surface border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-light-surface-container-high">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackLabel={item.shortTitle}
                    />
                  </div>
                  <div className="p-4 sm:p-5 lg:p-6 flex flex-col gap-2 sm:gap-3">
                    <span className="font-label text-label-sm sm:text-label-md text-light-primary uppercase">
                      {item.code}
                    </span>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant">
                      {item.summary}
                    </p>
                  </div>
                </div>
                <footer className="px-4 sm:px-5 lg:px-6 py-3.5 sm:py-4 border-t border-light-outline-variant bg-light-surface-container-low/50">
                  <button
                    type="button"
                    onClick={() => onSelectExpertise(item)}
                    className="inline-flex items-center gap-2 font-headline text-label-lg text-light-primary hover:text-light-primary-container transition-colors duration-state-change cursor-pointer"
                  >
                    <span>Détails des prestations</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
