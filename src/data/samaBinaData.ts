export interface ExpertiseItem {
  id: string;
  code: string;
  shortTitle: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  modalTitle: string;
  modalItems: string[];
  defaultProjectType: string;
  wide?: boolean;
}

export interface ApproachStep {
  number: string;
  icon: string;
  title: string;
  description: string;
}

export type PortfolioCategory =
  | 'all'
  | 'etudes'
  | 'construction'
  | 'gros-oeuvre'
  | 'interieur'
  | 'exterieur'
  | 'renovation'
  | '3d';

export interface PortfolioItem {
  id: string;
  categories: PortfolioCategory[];
  title: string;
  shortTitle: string;
  subtitle: string;
  caption: string;
  description?: string;
  image: string;
  imageAlt: string;
  layout: 'wide-left' | 'medium-right' | 'third' | 'full-feature';
}

export interface EquipmentItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface EngagementItem {
  number: string;
  title: string;
  description: string;
}

export const IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrBYBYLDWCqwP4iEnvmji5LCJxq_ZQowqWMwGEnc7DvZK-ncOgSR6ug5damUZYaBlXuCo2AtWONiIN3KstI58AXhd4U7JO5ip8VWcN9OvwUl1JX4kGcz669EtwTWSR9u9damaXvd7zSxXpBNQD3-pKEFejoVaGYcmMycGrSroPkZTd51E7Dm1bgod7u2C2Kd1x8jMaxXMkPighC4iGRk2h3nFtiJItAHJ-Xf4BtlSFrB6c_kavFcQXGjDik',
  heroArchitecture:
    'https://lh3.googleusercontent.com/aida/ALJJyrDOBDHldS4RGf8hkMejVqXfuXtzFm98Ly6frLaoauu9x4OVF_okKlVkqvePHERohMrm2Wnr_BE_tQ_9-9QNaMhb2W8B-JZpQuHxIq3tTvzXrSsP7clFOHiZ_HT3obNv-PwSX_a_2L-9j5Ns87-gTa81ri5s4-11XnfWk8N8TevMG32rNJ_5PmG8gdwgNtpI6Ba5ZaVPnv_ydOL0SttUhS-UUV64V2RK2WXy4-PwPVde_E7hHEt6h4MInMwCsA',
  aboutBlueprint:
    'https://lh3.googleusercontent.com/aida/ALJJyrBpzFSN_Mq3uLmx2NGDJ4ZeFF0owdomgy-dxUw4iDzCU5apc9qkQwq4Cyx5qvIehQfI65wzHYh65H7TJ01kqWkQNIfb3OwO80144zwfLHhrTIlDjgLhRaH82ZEHcnpDH54cFD9kTD9UCD8e5pEID_AUpb_wtHLm01FTrJ8z6Jgs-bqCrFEIrGnYuBPUZzwu7sVL4sqtkuz7YCKX9q1kl_15WrdzNzcYxhQmgM_CYT7PsuwWuJKYzQxQgz4',
  aboutSite:
    'https://lh3.googleusercontent.com/aida/ALJJyrAdkNGld-Oob-2KY3xk28SA71_mHxp3KniVq1D2vAJO5se7FGaLv1t3vZDf2DHUXDuB99y63r_NlYrc4xM9i3SnQ0273mkTSqwBELip1vS3TzP-LZ7byO5lK1BoT8Ul8IQvHH6YavGy1BnYlREnFfKCcMKzN5RPk2topXfCPA5W1B1pSrYOc8cGOpPEDmadTbpCjzFpkOh7FfxReL67a1O08bRyUwnBYwmYyiZinzunwgGk-p4',
  expEtudes:
    'https://lh3.googleusercontent.com/aida/ALJJyrA-tUPucmy1WSWuFSQsJZIlZ8w0zmRmtwd8oYlbpfz5eEPQWYzPRg72VIWk03NRV525xOKKB56KyvrwN-4tM7VP1612ruKrEO16nLC2oF2abSnHMp5vbg2F4hQcueB9CfG2yYq5Zfp3aaYkBFK7BFDEammcS_FF7acezi8WMSgbdad89kcY4s3QRC_-ligZ2xk4QFcpa38k-Mw5VFZcEFpv8FeSQ4oHIqFso1oUyjf34pwQDv0',
  expGrosOeuvre:
    'https://lh3.googleusercontent.com/aida/ALJJyrDueHJwbj7RBAbOBgP_NViQN-K8ABraHwJOYYlIOS36vvxbrn-_NdITwFvlJKu-3o-xq728ztY58w8durYQ-09a_26CZQePRMth--9qyjxaL9yMtxr38vJLTjCytP5O0yg4Z6OYZbrl2aYK43a8Tg2k35Xk1lyEPsS1hpbnqpHL6Udwn-yyUTq6exKZ7Xv-lSWqZ0q-LTuhmwKp3kMJZCFpQKeNwXAXiuTLIV3ubi755zMwW5t7nqsdkQ',
  expSecondOeuvre:
    'https://lh3.googleusercontent.com/aida/ALJJyrDWHi4ATDNZ2tgc11lMrFBxMeyRuAXMU64dZjui-P2AMDmbb9-VTNaGzyO2nSQ2iwSwwyGrBB9F6wEYuAtTBMTJuJz37EJp-725ga0nt2LxGZpuwt1Zd1wQZzxfhwAP5i7obQdvKLRxHKcaLQ1KRyZzF0cdfjcLZE9vFZwia6UD1tiUJbq1zxYYIXNxoDk3LD8SVEfpg4dwitQaDolq6Aiayu9RGK_cOTdVs9_X4t318wAJadlkqV_wmBTGZw',
  expRenovation:
    'https://lh3.googleusercontent.com/aida/ALJJyrC7vsWoeIr7dpSZmUDde3G71WeFPM3UYv2dU47175kiHip6jnqBif_UHysoVO_0iBDmu6d_et4El-GhX6VYIFfPX_2JnjT9Xws7sk8sbNxyrm9CGV4UxCH4tlx4ROeDUSzzbdHNtumhUOVUiGfoopUa6A7OmzDuiKgcQi8xJsfRM8gZHmnNKj3E2H9cyWx8YOgmcwoSW20nxHGRm4Meo9U4WyaUcfksb6lXtS8FOz3CLtYFLXXXwIir',
  expInstallations:
    'https://lh3.googleusercontent.com/aida/ALJJyrA2XV9RaYB2JJLmvaVp2919JXXXSGzup9lLbEvwBZbfDAyYNCKlF7nL4I3E3UHfiLOtCfaVSXYdPq3S4lHfEGzMC959ai3lko8oQyeDthA5yQCrFPzpqgBaEme9B7z7wgroI0Qs5BztH4r8Ypii6MKz9i26xp5p-muYyhIW5PBSLo3VQtcz_sXYSiPq-Vo9aJWzWXSdoK9lH_UP8riyWhxx_bEwdmTKdJP0g7A3KUDusTLtRUr2Hl4n66vD',
  eqPelle:
    'https://lh3.googleusercontent.com/aida/ALJJyrASyH6c4kYB-_gb8BZIWcTgL9Mwi64dbXd78XkopLx2E0Lsrm754o16qzlgdDVT0pIC89t2Z0ef_tJS17alN4yVvy3k_ZTSsNOqaRztZOzFWJ7gDkHn9kv4M2JPa-mfY1WrGQZqI72aFW38q1tUH0Ym-TX4-yvFQEOEUfdG16OaRv9Ik4zkufMhqjwVyKXWD-fDeyDgWZloZ0uu7PxIEs_IamdXzvSCSfXylC25tMUMSHS2',
  eqGrue:
    'https://lh3.googleusercontent.com/aida/ALJJyrDLGueTYhZOzQ0O2LR8W7BTWOdf_vc0G8q0aONBR5920n8FlbemZXEq1sic3BYShwPjoWxcBaMjUS1qf72veB_cUSerpkQKikwGxsguDPqQ-IvCfgyKfLtFrz2ze1bK_i1mQa3_8akv-sN4pKb4cT7u9s1bdA60O6REqtaWYLbReqEy59vAN4I4rZuYA0BzUeuNqgoBLiSk9OZBp8QjXDlOTbcLi2el4ic8gc-v973yCA',
  eqCamion:
    'https://lh3.googleusercontent.com/aida/ALJJyrDupu55ZkTr5tAFZhd79lEkuQjO6J41yxlBjp5nkMePYGGlz9Cf42ARVarVwc_DGUjHWNfKxT0yxDnc7IKWv9-xL5X-o5URfWkKSuyAy6zap2PbqFMjPDGtIJf8YDnKZAe0YdLPj047dW6BZtBxXBXfHqGiBusW5rz-grpdRvofQNKUeHRTY_p6qwFAqrY3zxwT64MeI-jkXfOKyvHI5_aduPpOy7rFNhTBbdA7TPNV7ftt1A',
  eqManutention:
    'https://lh3.googleusercontent.com/aida/ALJJyrA-Yx01MPVV_ZuV_wIEcxGONzWjMvou5crGDVvPBNMWK_8_BW3j7pIeBzrZNXRuzNZmdw9WWTpdWUeqfvu7JK-uuN3uuiQvZYR7eB7gmO5sFGB6WcsrOyIJDJoZLBRFhS-kF_x9xN8OJKyWJ6YIG-M_xoGmOkq2acygv9NI5svl4qmI8N8mEocBHnXy0HJ80fp9G-ESsq649C1QdPIeXXeDDzxF7M6gjC3Ts76-B7TkVKHmzVhZaLQW',
} as const;

export const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#apropos', label: 'À propos' },
  { href: '#expertises', label: 'Nos expertises' },
  { href: '#realisations', label: 'Nos réalisations' },
  { href: '#equipements', label: 'Nos équipements' },
  { href: '#contact', label: 'Contact' },
] as const;

export const EXPERTISES: ExpertiseItem[] = [
  {
    id: 'etudes',
    code: '01 — Études & Ingénierie',
    shortTitle: 'Études & Ingénierie',
    title: 'Conception, génie civil & 3D',
    summary:
      'Études architecturales, génie civil, VRD, études techniques, conception de projets et modélisation 3D.',
    image: IMAGES.expEtudes,
    imageAlt: 'Études architecturales et modélisation 3D',
    modalTitle: 'Études architecturales & techniques',
    modalItems: [
      'Études architecturales',
      'Architecture',
      'Génie civil',
      'VRD',
      'Études techniques',
      'Conception de projets',
      'Modélisation 3D',
    ],
    defaultProjectType: 'Étude architecturale',
  },
  {
    id: 'gros-oeuvre',
    code: '02 — Construction & Gros Œuvre',
    shortTitle: 'Construction & Gros Œuvre',
    title: 'Structures, fondations & bâti',
    summary:
      'Construction de bâtiments et villas, terrassement, infrastructures, béton armé, charpente métallique et maçonnerie.',
    image: IMAGES.expGrosOeuvre,
    imageAlt: 'Construction et gros œuvre en béton armé',
    modalTitle: 'Construction, structures & infrastructures',
    modalItems: [
      'Construction de bâtiments',
      'Construction de maisons et villas',
      'Terrassement',
      'Démolition',
      'Infrastructures',
      'Fondations',
      'Superstructures',
      'Béton armé',
      'Charpente métallique',
      'Maçonnerie',
    ],
    defaultProjectType: 'Construction',
  },
  {
    id: 'second-oeuvre',
    code: '03 — Aménagement & Second Œuvre',
    shortTitle: 'Aménagement & Second Œuvre',
    title: 'Revêtements, aluminium & finitions',
    summary:
      'Aménagement intérieur et extérieur, plâtrerie, carrelage, menuiserie aluminium, ferronnerie et finitions architecturales.',
    image: IMAGES.expSecondOeuvre,
    imageAlt: 'Aménagement intérieur et finitions architecturales',
    modalTitle: 'Aménagement & finitions architecturales',
    modalItems: [
      'Aménagement intérieur',
      'Aménagement extérieur',
      'Plâtrerie',
      'Carrelage',
      'Revêtements',
      'Menuiserie aluminium',
      'Ferronnerie',
      'Finitions architecturales',
    ],
    defaultProjectType: 'Aménagement intérieur',
  },
  {
    id: 'renovation',
    code: '04 — Rénovation & Décoration',
    shortTitle: 'Rénovation & Décoration',
    title: 'Restauration & habillage façades',
    summary:
      'Rénovation, restauration, décoration intérieure, peinture, traitement des espaces et habillage de façades GRC et HPL.',
    image: IMAGES.expRenovation,
    imageAlt: 'Rénovation et habillage de façades HPL et GRC',
    modalTitle: 'Rénovation, décoration & façades',
    modalItems: [
      'Rénovation',
      'Restauration',
      'Décoration intérieure',
      'Peinture intérieure et extérieure',
      'Traitement des espaces',
      'Habillage de façades',
      'GRC',
      'HPL',
    ],
    defaultProjectType: 'Rénovation',
  },
  {
    id: 'installations',
    code: '05 — Installations & Aménagements Extérieurs',
    shortTitle: 'Installations & Aménagements Extérieurs',
    title: 'Lots techniques, piscines & espaces verts',
    summary:
      'Électricité, plomberie, étanchéité, piscines, jardins et espaces verts, ferronnerie, charpente métallique et systèmes domotiques.',
    image: IMAGES.expInstallations,
    imageAlt: 'Piscine moderne, jardin et aménagement extérieur',
    modalTitle: 'Lots techniques, piscines & domotique',
    modalItems: [
      'Électricité',
      'Plomberie',
      'Étanchéité',
      'Piscines',
      'Jardins et espaces verts',
      'Ferronnerie',
      'Charpente métallique',
      'Systèmes domotiques',
    ],
    defaultProjectType: 'Aménagement extérieur',
    wide: true,
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    icon: 'assignment',
    title: 'Analyse du besoin',
    description:
      "Compréhension des attentes du maître d'ouvrage et des exigences du projet.",
  },
  {
    number: '02',
    icon: 'architecture',
    title: 'Études & Conception',
    description: 'Élaboration des études architecturales et des dossiers techniques.',
  },
  {
    number: '03',
    icon: 'fact_check',
    title: 'Préparation',
    description:
      'Préparation technique et administrative préalable au lancement du chantier.',
  },
  {
    number: '04',
    icon: 'engineering',
    title: 'Réalisation',
    description:
      "Exécution des travaux de construction, de gros œuvre et d'aménagement.",
  },
  {
    number: '05',
    icon: 'monitoring',
    title: 'Suivi & Coordination',
    description: 'Suivi technique et administratif continu des activités sur chantier.',
  },
  {
    number: '06',
    icon: 'verified',
    title: 'Finalisation & Livraison',
    description: "Réalisation des finitions architecturales et remise de l'ouvrage.",
  },
];

export const PORTFOLIO_FILTERS: { id: PortfolioCategory; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'etudes', label: 'Études architecturales' },
  { id: 'construction', label: 'Construction' },
  { id: 'gros-oeuvre', label: 'Gros œuvre' },
  { id: 'interieur', label: 'Aménagement intérieur' },
  { id: 'exterieur', label: 'Aménagement extérieur' },
  { id: 'renovation', label: 'Rénovation' },
  { id: '3d', label: 'Design 3D' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    categories: ['construction'],
    title: 'Architecture résidentielle contemporaine',
    shortTitle: 'Construction résidentielle',
    subtitle: 'Visuel illustratif — Construction',
    caption: 'Visuel illustratif — Construction de bâtiments et villas',
    image: IMAGES.heroArchitecture,
    imageAlt: 'Visuel illustratif — Construction résidentielle',
    layout: 'wide-left',
  },
  {
    id: 'p2',
    categories: ['etudes', '3d'],
    title: 'Études architecturales & Modélisation 3D',
    shortTitle: 'Études & Conception 3D',
    subtitle: 'Visuel illustratif — Études / Design 3D',
    caption: 'Visuel illustratif — Études architecturales et Design 3D',
    image: IMAGES.expEtudes,
    imageAlt: 'Visuel illustratif — Études architecturales et 3D',
    layout: 'medium-right',
  },
  {
    id: 'p3',
    categories: ['gros-oeuvre'],
    title: 'Structure en béton armé',
    shortTitle: 'Structures & Béton armé',
    subtitle: 'Visuel illustratif — Gros œuvre',
    caption: 'Visuel illustratif — Gros œuvre et superstructures',
    image: IMAGES.expGrosOeuvre,
    imageAlt: 'Visuel illustratif — Gros œuvre',
    layout: 'third',
  },
  {
    id: 'p4',
    categories: ['interieur'],
    title: 'Aménagement intérieur contemporain',
    shortTitle: 'Finitions intérieures',
    subtitle: 'Visuel illustratif — Aménagement intérieur',
    caption: 'Visuel illustratif — Second œuvre et finitions intérieures',
    image: IMAGES.expSecondOeuvre,
    imageAlt: 'Visuel illustratif — Aménagement intérieur',
    layout: 'third',
  },
  {
    id: 'p5',
    categories: ['renovation'],
    title: 'Rénovation & Habillage de façade',
    shortTitle: 'Habillage de façade',
    subtitle: 'Visuel illustratif — Rénovation',
    caption: 'Visuel illustratif — Rénovation et traitement de façades HPL/GRC',
    image: IMAGES.expRenovation,
    imageAlt: 'Visuel illustratif — Rénovation de façade',
    layout: 'third',
  },
  {
    id: 'p6',
    categories: ['exterieur'],
    title: 'Piscine & Aménagement extérieur',
    shortTitle: 'Piscines & Espaces extérieurs',
    subtitle: 'Visuel illustratif',
    caption: 'Visuel illustratif — Piscines, jardins et espaces verts',
    description:
      'Conception et réalisation de bassins, terrasses et aménagements paysagers.',
    image: IMAGES.expInstallations,
    imageAlt: 'Visuel illustratif — Aménagement extérieur et piscine',
    layout: 'full-feature',
  },
];

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: 'eq-pelle',
    title: 'Pelles hydrauliques',
    description:
      "Moyens mobilisables pour les travaux de terrassement, d'excavation et de préparation de terrain.",
    image: IMAGES.eqPelle,
    imageAlt: 'Pelle hydraulique sur chantier',
  },
  {
    id: 'eq-grue',
    title: 'Grues',
    description:
      "Équipements de levage adaptés à l'élévation des structures et à l'approvisionnement en hauteur.",
    image: IMAGES.eqGrue,
    imageAlt: 'Grue de chantier',
  },
  {
    id: 'eq-camion',
    title: 'Camions',
    description:
      "Véhicules affectés à l'acheminement des matériaux et à l'évacuation des déblais de chantier.",
    image: IMAGES.eqCamion,
    imageAlt: 'Camion de transport et chantier',
  },
  {
    id: 'eq-tp',
    title: 'Engins de travaux publics',
    description:
      'Matériel lourd dédié aux infrastructures, voiries, réseaux divers (VRD) et ouvrages hydrauliques.',
    image: IMAGES.aboutSite,
    imageAlt: 'Engins de travaux publics',
  },
  {
    id: 'eq-manutention',
    title: 'Matériel de manutention',
    description:
      'Solutions de manutention pour la gestion logistique et le déplacement des charges sur site.',
    image: IMAGES.eqManutention,
    imageAlt: 'Matériel de manutention',
  },
  {
    id: 'eq-outillage',
    title: 'Outillage de chantier',
    description:
      "Ensemble d'outillages spécialisés pour le gros œuvre, le second œuvre et les finitions.",
    image: IMAGES.aboutBlueprint,
    imageAlt: 'Outillage de chantier et équipements techniques',
  },
];

export const ENGAGEMENTS: EngagementItem[] = [
  {
    number: '01',
    title: 'Équipe pluridisciplinaire',
    description:
      'Architectes, ingénieurs, maçons, artisans et spécialistes réunis autour de votre ouvrage.',
  },
  {
    number: '02',
    title: 'Études & Réalisation',
    description:
      'Coordination directe entre les études techniques de conception et l’exécution des travaux.',
  },
  {
    number: '03',
    title: 'Suivi des chantiers',
    description:
      "Suivi technique et administratif structuré à chaque étape d'avancement du chantier.",
  },
  {
    number: '04',
    title: 'Compétences complémentaires',
    description:
      'Un réseau de spécialistes et un atelier dédié à la menuiserie aluminium et à la ferronnerie.',
  },
];

export const PROJECT_TYPES = [
  'Étude architecturale',
  'Génie civil',
  'VRD',
  'Construction',
  'Gros œuvre',
  'Charpente métallique',
  'Rénovation',
  'Aménagement intérieur',
  'Aménagement extérieur',
  'Piscine',
  'Autre',
] as const;

export const CONTACT_INFO = {
  company: 'E.U.R.L SAMA BINA',
  arabicName: 'م.ذ.ش.و.ذ.م.م سما بناء',
  address:
    'Cité des 360 logements, Ilot N°01, Section 12, Bâtiment D35, Lot N°690, Ben Aknoun, Alger, Algérie.',
  shortLocation: 'Ben Aknoun, Alger, Algérie',
  phoneDisplay: '+213 771 05 04 65',
  phoneHref: 'tel:+213771050465',
  whatsappHref: 'https://wa.me/213771050465',
  email: 'samabina.dz@gmail.com',
  emailHref: 'mailto:samabina.dz@gmail.com',
  website: 'www.samabina-dz.com',
  mapsHref: 'https://maps.google.com/?q=Ben+Aknoun+Alger+Algerie',
} as const;
