import { APPROACH_STEPS } from '../data/samaBinaData';

export function ApproachSection() {
  return (
    <section
      id="methode"
      className="bg-light-surface py-section-sm md:py-section-md lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:gap-8 lg:gap-12">
        <div className="flex flex-col gap-2 sm:gap-3 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block w-6 h-0.5 bg-light-secondary" />
            <span className="font-label text-label-sm sm:text-label-md text-light-primary uppercase">
              NOTRE MÉTHODE
            </span>
          </div>
          <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface text-balance">
            Un accompagnement structuré, de la conception à la livraison.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
          {APPROACH_STEPS.map((step) => (
            <div
              key={step.number}
              className="border border-light-outline-variant bg-light-surface-container-low rounded-sm p-4 sm:p-5 lg:p-6 flex md:flex-col gap-3 items-start md:items-stretch"
            >
              <div className="flex items-center justify-between shrink-0 md:w-full">
                <span className="font-label text-label-md text-light-primary">{step.number}</span>
                <span
                  className="hidden md:inline-block material-symbols-outlined text-light-primary text-title-lg"
                  aria-hidden="true"
                >
                  {step.icon}
                </span>
              </div>
              <div className="flex flex-col gap-1 sm:gap-2">
                <h3 className="font-headline text-title-md sm:text-title-lg text-light-on-surface">
                  {step.title}
                </h3>
                <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
