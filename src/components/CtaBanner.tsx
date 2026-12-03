export function CtaBanner() {
  return (
    <section className="bg-light-primary text-light-on-primary py-section-sm sm:py-section-md border-b border-light-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="font-display text-display-md-mobile sm:text-display-md text-light-on-primary text-balance">
            Vous avez un projet en tête ?
          </h2>
          <p className="font-body text-body-md sm:text-body-lg text-light-on-primary/90 text-pretty">
            Construction, rénovation, études architecturales ou aménagement : échangeons autour de
            votre besoin et étudions ensemble les solutions adaptées.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
          <a
            href="#devis"
            className="inline-flex items-center justify-center gap-2 bg-light-secondary text-light-on-secondary px-6 py-3.5 rounded-sm font-headline text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span>Demander une étude</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 border border-light-on-primary/40 text-light-on-primary px-6 py-3.5 rounded-sm font-headline text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span>Contacter notre équipe</span>
          </a>
        </div>
      </div>
    </section>
  );
}
