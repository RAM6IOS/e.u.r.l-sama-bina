import { CONTACT_INFO, EXPERTISES, IMAGES, NAV_LINKS, type ExpertiseItem } from '../data/samaBinaData';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onSelectExpertise: (expertise: ExpertiseItem) => void;
}

export function Footer({ onSelectExpertise }: FooterProps) {
  return (
    <footer className="bg-light-primary text-light-on-primary border-t border-light-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 lg:h-14 lg:w-14 bg-light-surface rounded-sm p-1 flex items-center justify-center shrink-0">
              <ResilientImage
                src={IMAGES.logo}
                alt="Logo officiel E.U.R.L SAMA BINA"
                className="h-full w-full object-contain"
                fallbackLabel="SB"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-md lg:text-title-lg text-light-on-primary">
                {CONTACT_INFO.company}
              </span>
              <span className="font-label text-label-sm text-light-secondary uppercase" dir="rtl">
                {CONTACT_INFO.arabicName}
              </span>
            </div>
          </div>
          <p className="font-body text-body-sm lg:text-body-md text-light-on-primary/85 text-pretty">
            SAMA BINA accompagne vos projets de construction, d&apos;études et d&apos;aménagement,
            de la conception à la réalisation.
          </p>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-3">
          <span className="font-label text-label-md text-light-secondary uppercase">
            Navigation
          </span>
          <nav className="flex flex-col gap-2 font-body text-body-sm text-light-on-primary/85">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-light-secondary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-3">
          <span className="font-label text-label-md text-light-secondary uppercase">
            Expertises
          </span>
          <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-primary/85">
            {EXPERTISES.map((exp) => (
              <li key={exp.id}>
                <button
                  type="button"
                  onClick={() => onSelectExpertise(exp)}
                  className="text-left hover:text-light-secondary transition-colors cursor-pointer"
                >
                  {exp.shortTitle}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-3">
          <span className="font-label text-label-md text-light-secondary uppercase">
            Coordonnées
          </span>
          <div className="flex flex-col gap-2 font-body text-body-sm text-light-on-primary/85">
            <p>{CONTACT_INFO.shortLocation}</p>
            <a
              href={CONTACT_INFO.phoneHref}
              className="hover:text-light-secondary tabular-nums"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
            <a href={CONTACT_INFO.emailHref} className="hover:text-light-secondary">
              {CONTACT_INFO.email}
            </a>
            <span>{CONTACT_INFO.website}</span>
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-light-secondary hover:underline pt-1"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>WhatsApp : {CONTACT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-light-on-primary/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-body text-body-sm text-light-on-primary/75">
            © 2026 {CONTACT_INFO.company}. Tous droits réservés.
          </span>
          <span className="font-label text-label-sm text-light-secondary">
            De l&apos;étude à la réalisation
          </span>
        </div>
      </div>
    </footer>
  );
}
