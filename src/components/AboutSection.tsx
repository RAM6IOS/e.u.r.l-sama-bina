import { IMAGES } from '../data/samaBinaData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section
      id="apropos"
      className="bg-light-surface py-section-sm md:py-section-md lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block w-6 h-0.5 bg-light-secondary" />
            <span className="font-label text-label-sm sm:text-label-md text-light-primary uppercase">
              QUI SOMMES-NOUS ?
            </span>
          </div>

          <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface text-balance">
            Une expertise multidisciplinaire au service de vos projets.
          </h2>

          <div className="flex flex-col gap-3 sm:gap-4 font-body text-body-md text-light-on-surface-variant text-pretty">
            <p>
              E.U.R.L SAMA BINA est une entreprise d&apos;étude et de réalisation spécialisée dans
              les travaux de bâtiment, les travaux publics et les travaux hydrauliques.
            </p>
            <p>
              Grâce à une équipe pluridisciplinaire composée d&apos;architectes, d&apos;ingénieurs,
              d&apos;artisans et de spécialistes du bâtiment, l&apos;entreprise intervient dans les
              études, l&apos;exécution et le suivi technique et administratif des chantiers.
            </p>
            <p>
              Son approche couvre plusieurs domaines, de la conception architecturale aux travaux de
              gros œuvre, jusqu&apos;aux aménagements intérieurs et extérieurs.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-light-outline-variant">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary uppercase">
                Domaine 01
              </span>
              <span className="font-headline text-title-md text-light-on-surface">Bâtiment</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary uppercase">
                Domaine 02
              </span>
              <span className="font-headline text-title-md text-light-on-surface">
                Travaux Publics
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary uppercase">
                Domaine 03
              </span>
              <span className="font-headline text-title-md text-light-on-surface">Hydraulique</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <figure className="bg-light-surface-container-low border border-light-outline-variant rounded-sm overflow-hidden flex flex-col">
            <div className="aspect-[4/3] overflow-hidden">
              <ResilientImage
                src={IMAGES.aboutBlueprint}
                alt="Plans architecturaux et études techniques"
                className="w-full h-full object-cover"
                fallbackLabel="Conception & Plans"
              />
            </div>
            <figcaption className="p-4 border-t border-light-outline-variant flex items-center justify-between">
              <span className="font-headline text-title-md text-light-on-surface">
                Conception &amp; Plans
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">ÉTUDES</span>
            </figcaption>
          </figure>

          <figure className="bg-light-surface-container-low border border-light-outline-variant rounded-sm overflow-hidden flex flex-col lg:mt-10">
            <div className="aspect-[4/3] overflow-hidden">
              <ResilientImage
                src={IMAGES.aboutSite}
                alt="Exécution de chantier en béton armé"
                className="w-full h-full object-cover"
                fallbackLabel="Exécution & Suivi"
              />
            </div>
            <figcaption className="p-4 border-t border-light-outline-variant flex items-center justify-between">
              <span className="font-headline text-title-md text-light-on-surface">
                Exécution &amp; Suivi
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                CHANTIER
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
