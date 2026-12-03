import { ENGAGEMENTS } from '../data/samaBinaData';

export function EngagementsSection() {
  return (
    <section
      id="engagements"
      className="bg-light-background py-section-sm md:py-section-md lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 lg:gap-12">
        <div className="flex flex-col gap-2 sm:gap-3 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block w-6 h-0.5 bg-light-secondary" />
            <span className="font-label text-label-sm sm:text-label-md text-light-primary uppercase">
              NOS ENGAGEMENTS
            </span>
          </div>
          <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface text-balance">
            Une organisation intégrée pour mieux concrétiser vos projets.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {ENGAGEMENTS.map((item) => (
            <div
              key={item.number}
              className="bg-light-surface border border-light-outline-variant rounded-sm p-5 sm:p-6 flex flex-col gap-2.5 sm:gap-3"
            >
              <span className="font-label text-label-md text-light-primary">{item.number}</span>
              <h3 className="font-headline text-title-md text-light-on-surface">{item.title}</h3>
              <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
