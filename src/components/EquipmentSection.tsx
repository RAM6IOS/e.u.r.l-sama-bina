import { EQUIPMENT_ITEMS } from '../data/samaBinaData';
import { ResilientImage } from './ResilientImage';

export function EquipmentSection() {
  return (
    <section
      id="equipements"
      className="bg-light-surface py-section-sm md:py-section-md lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:gap-8 lg:gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-end">
          <div className="lg:col-span-7 flex flex-col gap-2 sm:gap-3">
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block w-6 h-0.5 bg-light-secondary" />
              <span className="font-label text-label-sm sm:text-label-md text-light-primary uppercase">
                NOS MOYENS DE RÉALISATION
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface text-balance">
              Des moyens adaptés aux exigences de vos chantiers.
            </h2>
          </div>
          <div className="hidden lg:block lg:col-span-5">
            <p className="font-body text-body-md text-light-on-surface-variant">
              SAMA BINA mobilise des équipements et moyens matériels dédiés aux travaux de
              terrassement, de levage, de transport et d&apos;exécution sur chantier.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
          {EQUIPMENT_ITEMS.map((item) => (
            <article
              key={item.id}
              className="bg-light-surface-container-low border border-light-outline-variant rounded-sm overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-light-surface-container-high">
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackLabel={item.title}
                />
              </div>
              <div className="p-3 sm:p-4 lg:p-5 flex flex-col gap-1.5 sm:gap-2">
                <h3 className="font-headline text-body-md sm:text-title-md lg:text-title-lg font-semibold text-light-on-surface">
                  {item.title}
                </h3>
                <p className="hidden sm:block font-body text-body-sm lg:text-body-md text-light-on-surface-variant">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
