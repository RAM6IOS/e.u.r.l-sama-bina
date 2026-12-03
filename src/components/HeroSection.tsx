import { IMAGES } from '../data/samaBinaData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="accueil" className="relative bg-light-primary text-light-on-primary overflow-hidden">
      <div className="absolute inset-0">
        <ResilientImage
          src={IMAGES.heroArchitecture}
          alt="Architecture contemporaine et réalisation immobilière"
          className="w-full h-full object-cover"
          fallbackLabel="E.U.R.L SAMA BINA"
        />
        <div className="absolute inset-0 bg-light-primary/85 md:bg-light-primary/75" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        <div className="lg:col-span-8 flex flex-col gap-5 sm:gap-6">
          <div className="inline-flex items-center gap-3">
            <span className="hidden sm:inline-block w-6 lg:w-8 h-0.5 bg-light-secondary shrink-0" />
            <span className="font-label text-label-sm sm:text-label-md text-light-secondary uppercase">
              E.U.R.L SAMA BINA — ÉTUDE &amp; RÉALISATION
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-md lg:text-display-lg text-light-on-primary text-balance">
            Construire aujourd&apos;hui les projets de demain.
          </h1>

          <p className="font-body text-body-md sm:text-body-lg text-light-on-primary/90 max-w-prose text-pretty">
            De l&apos;étude architecturale à la réalisation, SAMA BINA vous accompagne dans vos
            projets de construction, de rénovation et d&apos;aménagement avec une approche intégrée
            et pluridisciplinaire.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
            <a
              href="#expertises"
              className="inline-flex items-center justify-center gap-2 bg-light-secondary text-light-on-secondary px-5 sm:px-6 py-3.5 sm:py-3 rounded-sm font-headline text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-secondary-container whitespace-nowrap shrink-0"
            >
              <span>Découvrir nos expertises</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>

            <a
              href="#devis"
              className="inline-flex items-center justify-center gap-2 border border-light-on-primary/40 bg-light-primary/60 text-light-on-primary px-5 sm:px-6 py-3.5 rounded-sm font-headline text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary whitespace-nowrap shrink-0"
            >
              <span>Parler de votre projet</span>
            </a>
          </div>
        </div>

        <div className="hidden lg:flex lg:col-span-4 flex-col gap-4 border-l border-light-secondary/40 pl-6">
          <span className="font-label text-label-md text-light-secondary uppercase">
            Positionnement
          </span>
          <p className="font-body text-body-md text-light-on-primary/90">
            « De l&apos;étude à la réalisation, un partenaire pour chaque projet. »
          </p>
          <span className="font-label text-label-sm text-light-on-primary/70">
            Ben Aknoun, Alger — Algérie
          </span>
        </div>
      </div>

      <div className="hidden md:block relative border-t border-light-on-primary/15 bg-light-primary/90">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <span className="font-label text-label-sm text-light-on-primary/80 uppercase">
            Bureau d&apos;Études &amp; Entreprise de Réalisation
          </span>
          <a
            href="#apropos"
            className="inline-flex items-center gap-2 font-label text-label-sm text-light-secondary hover:text-light-on-primary transition-colors duration-state-change"
          >
            <span>Défiler pour découvrir</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              south
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
