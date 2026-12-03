import { CONTACT_INFO } from '../data/samaBinaData';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-light-background py-section-sm md:py-section-md lg:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6">
          <div className="flex flex-col gap-2 sm:gap-3">
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block w-6 h-0.5 bg-light-secondary" />
              <span className="font-label text-label-sm sm:text-label-md text-light-primary uppercase">
                CONTACT &amp; LOCALISATION
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface">
              Contactez-nous
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {CONTACT_INFO.company} — Étude et réalisation en travaux bâtiment, travaux publics et
              hydrauliques.
            </p>
          </div>

          <div className="bg-light-surface border border-light-outline-variant rounded-sm p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex items-start gap-4">
              <span
                className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Adresse
                </span>
                <p className="font-body text-body-md text-light-on-surface">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span
                className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                aria-hidden="true"
              >
                call
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Téléphone
                </span>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-headline text-title-md text-light-primary hover:underline tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span
                className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                aria-hidden="true"
              >
                mail
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  E-mail
                </span>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="font-headline text-title-md text-light-primary hover:underline break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span
                className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                aria-hidden="true"
              >
                language
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Site web
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  {CONTACT_INFO.website}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-light-outline-variant flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-light-secondary text-light-on-secondary px-5 py-3 rounded-sm font-headline text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>Échanger sur WhatsApp</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-5 py-3 rounded-sm font-headline text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span>Appeler</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="bg-light-surface border border-light-outline-variant rounded-sm p-5 sm:p-6 h-full min-h-80 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-primary uppercase">
                  BEN AKNOUN, ALGER
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  Plan de situation
                </h3>
              </div>
              <span
                className="material-symbols-outlined text-light-primary text-headline-md"
                aria-hidden="true"
              >
                map
              </span>
            </div>

            <div className="my-5 sm:my-6 flex-1 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-6 flex flex-col items-center justify-center text-center gap-3 relative overflow-hidden">
              <span
                className="material-symbols-outlined text-light-primary text-display-md"
                aria-hidden="true"
              >
                pin_drop
              </span>
              <p className="font-headline text-title-md text-light-on-surface">
                {CONTACT_INFO.company}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant max-w-sm">
                Cité des 360 logements, Ilot N°01, Section 12, Bâtiment D35, Lot N°690 — Ben Aknoun,
                Alger, Algérie.
              </p>
            </div>

            <a
              href={CONTACT_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-light-outline-variant bg-light-surface text-light-primary px-5 py-3 rounded-sm font-headline text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change"
            >
              <span>Ouvrir la localisation sur Google Maps</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                open_in_new
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
