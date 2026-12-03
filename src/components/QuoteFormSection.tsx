import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { CONTACT_INFO, PROJECT_TYPES } from '../data/samaBinaData';

interface QuoteFormSectionProps {
  preselectedType?: string;
}

interface FormValues {
  name: string;
  company: string;
  phone: string;
  email: string;
  type: string;
  location: string;
  surface: string;
  budget: string;
  description: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  type?: string;
  location?: string;
  description?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  company: '',
  phone: '',
  email: '',
  type: '',
  location: '',
  surface: '',
  budget: '',
  description: '',
};

export function QuoteFormSection({ preselectedType }: QuoteFormSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  useEffect(() => {
    if (preselectedType) {
      setValues((prev) => ({ ...prev, type: preselectedType }));
      setErrors((prev) => ({ ...prev, type: undefined }));
    }
  }, [preselectedType]);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selected = Array.from(e.target.files);
    setFiles((prev) => {
      const existingNames = new Set(prev.map((f) => `${f.name}-${f.size}`));
      const next = [...prev];
      selected.forEach((file) => {
        if (!existingNames.has(`${file.name}-${file.size}`)) {
          next.push(file);
        }
      });
      return next;
    });
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Veuillez renseigner votre nom complet.';
    }
    if (values.phone.replace(/\D/g, '').length < 9) {
      nextErrors.phone = 'Veuillez saisir un numéro de téléphone valide (au moins 9 chiffres).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Veuillez saisir une adresse e-mail valide.';
    }
    if (!values.type) {
      nextErrors.type = 'Veuillez sélectionner le type de projet.';
    }
    if (values.location.trim().length < 2) {
      nextErrors.location = 'Veuillez préciser la localisation du projet.';
    }
    if (values.description.trim().length < 10) {
      nextErrors.description = 'Veuillez décrire brièvement votre projet (10 caractères min.).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({ ...values });
    }, 300);
  };

  const buildMessageBody = (data: FormValues) => {
    const lines = [
      `Bonjour E.U.R.L SAMA BINA,`,
      ``,
      `Je souhaite vous soumettre une demande d'étude / devis :`,
      `- Nom complet : ${data.name}`,
      data.company ? `- Entreprise : ${data.company}` : null,
      `- Téléphone : ${data.phone}`,
      `- E-mail : ${data.email}`,
      `- Type de projet : ${data.type}`,
      `- Localisation : ${data.location}`,
      data.surface ? `- Surface approximative : ${data.surface}` : null,
      data.budget ? `- Budget estimatif : ${data.budget}` : null,
      files.length > 0 ? `- Pièces jointes préparées : ${files.map((f) => f.name).join(', ')}` : null,
      ``,
      `Description :`,
      data.description,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setFiles([]);
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <section
      id="devis"
      className="bg-light-surface py-section-sm md:py-section-md lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:gap-8 lg:gap-10">
        <div className="flex flex-col gap-2 sm:gap-3">
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block w-6 h-0.5 bg-light-secondary" />
            <span className="font-label text-label-sm sm:text-label-md text-light-primary uppercase">
              DEMANDE D&apos;ÉTUDE OU DE DEVIS
            </span>
          </div>
          <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface">
            Présentez-nous votre projet.
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Quelques informations nous permettront de mieux comprendre votre besoin.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-4 sm:p-6 lg:p-8 flex flex-col gap-5 sm:gap-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <label className="flex flex-col gap-2">
              <span className="font-headline text-label-lg text-light-on-surface">
                Nom complet *
              </span>
              <input
                type="text"
                value={values.name}
                onChange={(e) => handleChange('name', e.target.value)}
                aria-invalid={Boolean(errors.name)}
                placeholder="Votre nom et prénom"
                className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
              {errors.name && (
                <span className="font-body text-body-sm text-light-error">{errors.name}</span>
              )}
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-headline text-label-lg text-light-on-surface">
                Entreprise (facultatif)
              </span>
              <input
                type="text"
                value={values.company}
                onChange={(e) => handleChange('company', e.target.value)}
                placeholder="Raison sociale ou organisme"
                className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-headline text-label-lg text-light-on-surface">
                Numéro de téléphone *
              </span>
              <input
                type="tel"
                inputMode="tel"
                value={values.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                aria-invalid={Boolean(errors.phone)}
                placeholder="+213 7XX XX XX XX"
                className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary tabular-nums"
              />
              {errors.phone && (
                <span className="font-body text-body-sm text-light-error">{errors.phone}</span>
              )}
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-headline text-label-lg text-light-on-surface">
                Adresse e-mail *
              </span>
              <input
                type="email"
                inputMode="email"
                value={values.email}
                onChange={(e) => handleChange('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                placeholder="nom@domaine.dz"
                className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
              {errors.email && (
                <span className="font-body text-body-sm text-light-error">{errors.email}</span>
              )}
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-headline text-label-lg text-light-on-surface">
                Type de projet *
              </span>
              <select
                value={values.type}
                onChange={(e) => handleChange('type', e.target.value)}
                aria-invalid={Boolean(errors.type)}
                className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              >
                <option value="">Sélectionnez un type de projet</option>
                {PROJECT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.type && (
                <span className="font-body text-body-sm text-light-error">{errors.type}</span>
              )}
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-headline text-label-lg text-light-on-surface">
                Localisation du projet *
              </span>
              <input
                type="text"
                value={values.location}
                onChange={(e) => handleChange('location', e.target.value)}
                aria-invalid={Boolean(errors.location)}
                placeholder="Commune, Wilaya (ex. Ben Aknoun, Alger)"
                className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
              {errors.location && (
                <span className="font-body text-body-sm text-light-error">{errors.location}</span>
              )}
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-headline text-label-lg text-light-on-surface">
                Surface approximative (facultatif)
              </span>
              <input
                type="text"
                value={values.surface}
                onChange={(e) => handleChange('surface', e.target.value)}
                placeholder="Ex. 350 m²"
                className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-headline text-label-lg text-light-on-surface">
                Budget estimatif (facultatif)
              </span>
              <input
                type="text"
                value={values.budget}
                onChange={(e) => handleChange('budget', e.target.value)}
                placeholder="Fourchette budgétaire envisagée"
                className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="font-headline text-label-lg text-light-on-surface">
              Description du projet *
            </span>
            <textarea
              rows={4}
              value={values.description}
              onChange={(e) => handleChange('description', e.target.value)}
              aria-invalid={Boolean(errors.description)}
              placeholder="Décrivez vos objectifs, l'état actuel du terrain ou du bâti et vos attentes..."
              className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
            {errors.description && (
              <span className="font-body text-body-sm text-light-error">{errors.description}</span>
            )}
          </label>

          <div className="flex flex-col gap-2">
            <label className="flex flex-col gap-2">
              <span className="font-headline text-label-lg text-light-on-surface">
                Plans et documents (facultatif)
              </span>
              <input
                type="file"
                multiple
                accept=".pdf,.dwg,.dxf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-2.5 font-body text-body-sm text-light-on-surface-variant file:mr-4 file:py-1.5 file:px-3 file:rounded-sm file:border-0 file:bg-light-primary file:text-light-on-primary file:font-headline file:text-label-sm cursor-pointer"
              />
            </label>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Formats acceptés : PDF, DWG, DXF, JPG, PNG.
            </span>

            {files.length > 0 && (
              <ul className="flex flex-wrap gap-2 pt-1">
                {files.map((file, idx) => (
                  <li
                    key={`${file.name}-${file.size}`}
                    className="inline-flex items-center gap-2 bg-light-surface border border-light-outline-variant px-3 py-1.5 rounded-sm text-body-sm text-light-on-surface"
                  >
                    <span className="truncate max-w-48">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      aria-label={`Retirer ${file.name}`}
                      className="text-light-on-surface-variant hover:text-light-error transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 bg-light-secondary text-light-on-secondary px-7 py-3.5 rounded-sm font-headline text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{isSubmitting ? 'Préparation en cours...' : 'Envoyer ma demande'}</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                send
              </span>
            </button>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Les champs marqués d&apos;un astérisque (*) sont obligatoires.
            </span>
          </div>

          {submittedData && (
            <div
              className="bg-light-surface border border-light-success rounded-sm p-5 flex flex-col gap-4"
              role="status"
            >
              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-light-success text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Demande préparée avec succès
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Votre récapitulatif de projet ({submittedData.type} à {submittedData.location})
                    est prêt. Transmettez votre dossier directement à l&apos;équipe SAMA BINA par
                    WhatsApp ou par e-mail :
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pl-0 sm:pl-8">
                <a
                  href={`${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
                    buildMessageBody(submittedData)
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-light-secondary text-light-on-secondary px-5 py-2.5 rounded-sm font-headline text-label-lg hover:bg-light-secondary-container transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  <span>Transmettre sur WhatsApp</span>
                </a>
                <a
                  href={`${CONTACT_INFO.emailHref}?subject=${encodeURIComponent(
                    `Demande de devis — ${submittedData.type} (${submittedData.location})`
                  )}&body=${encodeURIComponent(buildMessageBody(submittedData))}`}
                  className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-5 py-2.5 rounded-sm font-headline text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    mail
                  </span>
                  <span>Envoyer par e-mail</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-1.5 border border-light-outline-variant bg-light-surface text-light-on-surface px-4 py-2.5 rounded-sm font-headline text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Nouvelle demande</span>
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
