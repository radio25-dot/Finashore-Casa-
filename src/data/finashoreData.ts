export interface StorySlide {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  image?: string;
  accentCard?: {
    kicker: string;
    metric: string;
    caption: string;
    theme: 'cobalt' | 'azure' | 'amber';
  };
  ctaLabel: string;
  ctaTab: 'services' | 'careers' | 'contact';
}

export interface StoryHighlight {
  id: string;
  label: string;
  coverImage?: string;
  coverTheme?: 'cobalt' | 'azure' | 'amber';
  coverShortText?: string;
  slides: StorySlide[];
}

export interface FeedComment {
  id: string;
  author: string;
  role: string;
  text: string;
  timeAgo: string;
}

export interface FeedPost {
  id: string;
  type: 'photo' | 'editorial';
  image?: string;
  imageAlt: string;
  aspectHint: 'square' | 'landscape' | 'portrait';
  editorialCard?: {
    kicker: string;
    headline: string;
    metric: string;
    subtext: string;
    theme: 'cobalt' | 'slate' | 'azure';
  };
  title: string;
  category: string;
  location: string;
  timeAgo: string;
  caption: string;
  hashtags: string[];
  initialLikes: number;
  comments: FeedComment[];
  isPinned?: boolean;
  isReel?: boolean;
}

export interface ServicePillar {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  proofMetric: string;
  proofContext: string;
}

export interface JobOffer {
  id: string;
  title: string;
  department: string;
  contract: string;
  languages: string;
  location: string;
  schedule: string;
  highlights: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const FINASHORE_PROFILE = {
  handle: 'finashore.casablanca',
  displayName: 'Finashore',
  tagline: "Centre d'Appel & Expérience Client · Sidi Maarouf, Casablanca",
  bioLines: [
    "Partenaire nearshore d'excellence pour la relation client multicanal, la télévente B2B/B2C et le support technique.",
    'Plateaux modernes à Sidi Maarouf · Équipes francophones, anglophones, hispanophones et arabophones.',
  ],
  addressShort: 'Lot. La Colline II, Sidi Maarouf, Casablanca 20270',
  phone: '0522473722',
  email: 'contact@finashore.com',
  careersEmail: 'contact@finashore.com',
  stats: {
    posts: 128,
    followers: '14,8 k',
    satisfaction: '98,4 %',
  },
};

export const STORY_HIGHLIGHTS: StoryHighlight[] = [
  {
    id: 'sidi-maarouf',
    label: 'Sidi Maarouf',
    coverImage: '/src/assets/images/finashore_sidi_maarouf_campus_1797581723370.jpg',
    slides: [
      {
        id: 'sm-1',
        title: 'Campus La Colline II · Sidi Maarouf',
        subtitle:
          "Au cœur du pôle tertiaire de Casablanca, à 3 minutes de l'arrêt Tramway T1 Sidi Maarouf.",
        location: 'Sidi Maarouf, Casablanca',
        image: '/src/assets/images/finashore_sidi_maarouf_campus_1797581723370.jpg',
        ctaLabel: 'Planifier une visite',
        ctaTab: 'contact',
      },
      {
        id: 'sm-2',
        title: 'Plateaux ergonomiques & lumineux',
        subtitle:
          '350+ positions équipées de double écran, casques antibruit professionnels et acoustique traitée.',
        location: 'Open Space Finashore',
        image: '/src/assets/images/finashore_plateau_casablanca_1797581720364.jpg',
        ctaLabel: 'Découvrir nos services',
        ctaTab: 'services',
      },
    ],
  },
  {
    id: 'equipes',
    label: 'Nos Équipes',
    coverImage: '/src/assets/images/finashore_conseillere_portrait_1797581721685.jpg',
    slides: [
      {
        id: 'eq-1',
        title: "L'écoute active au cœur de chaque appel",
        subtitle:
          'Des conseillers formés en continu pour représenter fidèlement votre marque auprès de vos clients européens et marocains.',
        location: 'Service Client Multicanal',
        image: '/src/assets/images/finashore_conseillere_portrait_1797581721685.jpg',
        ctaLabel: 'Externaliser avec nous',
        ctaTab: 'services',
      },
      {
        id: 'eq-2',
        title: 'Briefings quotidiens & pilotage qualité',
        subtitle:
          'Supervision de proximité, calibration hebdomadaire et suivi transparent de vos KPI en temps réel.',
        location: 'Salle Horizon · Sidi Maarouf',
        image: '/src/assets/images/finashore_equipe_briefing_1797581722396.jpg',
        ctaLabel: 'Voir nos offres',
        ctaTab: 'careers',
      },
    ],
  },
  {
    id: 'tech-support',
    label: 'Tech & CRM',
    coverImage: '/src/assets/images/finashore_support_technique_1797581722019.jpg',
    slides: [
      {
        id: 'ts-1',
        title: 'Support Technique N1 / N2 & Omnicanal',
        subtitle:
          'Intégration native sur Salesforce, Zendesk, HubSpot et Freshdesk avec sécurité conforme ISO 27001 & RGPD.',
        location: 'Tech Lab Finashore',
        image: '/src/assets/images/finashore_support_technique_1797581722019.jpg',
        ctaLabel: 'Demander un audit',
        ctaTab: 'contact',
      },
    ],
  },
  {
    id: 'academy',
    label: 'Académie',
    coverImage: '/src/assets/images/finashore_formation_academy_1797581721306.jpg',
    slides: [
      {
        id: 'ac-1',
        title: 'Finashore Academy · Montée en compétence',
        subtitle:
          'Chaque collaborateur suit un parcours certifiant dès son intégration : posture vocale, outils CRM et culture client.',
        location: 'Centre de Formation Casablanca',
        image: '/src/assets/images/finashore_formation_academy_1797581721306.jpg',
        ctaLabel: 'Rejoindre le programme',
        ctaTab: 'careers',
      },
    ],
  },
  {
    id: 'recrutement',
    label: 'Recrutement',
    coverTheme: 'cobalt',
    coverShortText: 'CDI',
    slides: [
      {
        id: 'rec-1',
        title: 'Nous recrutons à Sidi Maarouf',
        subtitle:
          'CDI dès le 1er jour, CNSS & mutuelle privée, primes déplafonnées, transport assuré et évolution interne rapide.',
        location: 'Casablanca · Recrutement Ouvert',
        accentCard: {
          kicker: 'Campagne Casablanca 2026',
          metric: '45 postes ouverts',
          caption: 'Conseillers Client FR/EN · Télévente B2B · Support Technique · Superviseurs',
          theme: 'cobalt',
        },
        ctaLabel: 'Postuler maintenant',
        ctaTab: 'careers',
      },
    ],
  },
];

export const FEED_POSTS: FeedPost[] = [
  {
    id: 'post-plateau',
    type: 'photo',
    image: '/src/assets/images/finashore_plateau_casablanca_1797581720364.jpg',
    imageAlt:
      'Plateau moderne du centre d’appel Finashore à Sidi Maarouf Casablanca avec postes ergonomiques et conseillers client',
    aspectHint: 'landscape',
    isPinned: true,
    title: 'Notre plateau principal à Sidi Maarouf, Casablanca',
    category: 'Infrastructure',
    location: 'Sidi Maarouf, Casablanca',
    timeAgo: 'Épinglé',
    caption:
      "Bienvenue chez Finashore à Sidi Maarouf. Nos plateaux baignés de lumière naturelle accueillent plus de 350 positions dédiées à l'excellence relationnelle pour des marques françaises, européennes et marocaines.",
    hashtags: ['#Finashore', '#CentreDAppelCasablanca', '#SidiMaarouf', '#RelationClient'],
    initialLikes: 342,
    comments: [
      {
        id: 'c-1',
        author: 'Salma Benjelloun',
        role: 'Responsable Qualité',
        text: 'Un cadre de travail calme et lumineux qui fait toute la différence sur la qualité des échanges.',
        timeAgo: '2 j',
      },
      {
        id: 'c-2',
        author: 'Karim El Fassi',
        role: 'Directeur Opérations B2B',
        text: 'Bravo aux équipes pour le dernier audit SLA à 98,4 % de satisfaction !',
        timeAgo: '1 j',
      },
    ],
  },
  {
    id: 'post-conseillere',
    type: 'photo',
    image: '/src/assets/images/finashore_conseillere_portrait_1797581721685.jpg',
    imageAlt:
      'Conseillère clientèle souriante chez Finashore Casablanca équipée d’un casque professionnel',
    aspectHint: 'square',
    isPinned: true,
    title: "L'humain au premier plan de chaque conversation",
    category: 'Service Client',
    location: 'Plateau Relation Client · Casablanca',
    timeAgo: 'Il y a 1 jour',
    caption:
      "Derrière chaque ticket résolu et chaque appel entrant, il y a une voix attentive et bienveillante. Chez Finashore, nous mesurons notre réussite à la satisfaction durable de vos clients finaux.",
    hashtags: ['#ExpérienceClient', '#CustomerCare', '#Casablanca', '#NearshoreMaroc'],
    initialLikes: 289,
    comments: [
      {
        id: 'c-3',
        author: 'Nadia Chraibi',
        role: 'Team Leader',
        text: "Fière de notre équipe service client qui maintient un temps d'attente inférieur à 18 secondes.",
        timeAgo: '18 h',
      },
    ],
  },
  {
    id: 'post-kpi-csat',
    type: 'editorial',
    imageAlt: 'Performance Finashore 98,4 pourcent de satisfaction client et conformité ISO 27001',
    aspectHint: 'square',
    editorialCard: {
      kicker: 'Bilan Opérationnel 2026',
      headline: 'Satisfaction Client & Maîtrise SLA',
      metric: '98,4 %',
      subtext: 'Taux de résolution au premier contact · Temps moyen de réponse < 18 s · 24/7',
      theme: 'cobalt',
    },
    title: '98,4 % de satisfaction client sur nos opérations dédiées',
    category: 'Performance SLA',
    location: 'Finashore Analytics · Casablanca',
    timeAgo: 'Il y a 3 jours',
    caption:
      "La qualité nearshore ne s'improvise pas : double écoute constructive, scripts intelligents, tableaux de bord transparents et stabilité des équipes à Sidi Maarouf.",
    hashtags: ['#QualitéService', '#SLA', '#BPO', '#FinashoreCasablanca'],
    initialLikes: 214,
    comments: [],
  },
  {
    id: 'post-briefing',
    type: 'photo',
    image: '/src/assets/images/finashore_equipe_briefing_1797581722396.jpg',
    imageAlt:
      'Équipe multiculturelle Finashore Sidi Maarouf en réunion de briefing et pilotage relation client',
    aspectHint: 'square',
    title: 'Briefing matinal des superviseurs et chargés de clientèle',
    category: 'Vie d’équipe',
    location: 'Sidi Maarouf, Casablanca',
    timeAgo: 'Il y a 5 jours',
    caption:
      "Chaque matin sur notre site de Sidi Maarouf, nos superviseurs animent un point de 15 minutes autour des retours clients, des objectifs du jour et du partage de bonnes pratiques.",
    hashtags: ['#TravailDEquipe', '#ManagementBienveillant', '#SidiMaarouf'],
    initialLikes: 267,
    comments: [
      {
        id: 'c-4',
        author: 'Youssef Berrada',
        role: 'Superviseur Plateau',
        text: "L'énergie du matin lance toujours de belles journées de performance.",
        timeAgo: '4 j',
      },
    ],
  },
  {
    id: 'post-tech-support',
    type: 'photo',
    image: '/src/assets/images/finashore_support_technique_1797581722019.jpg',
    imageAlt:
      'Spécialiste support technique Finashore analysant des tickets CRM sur double écran',
    aspectHint: 'square',
    title: 'Support Technique N1/N2 & Pilotage Omnicanal',
    category: 'Support Technique',
    location: 'Tech Lab · Sidi Maarouf',
    timeAgo: 'Il y a 1 semaine',
    caption:
      "Téléphonie IP haute disponibilité, traitement des tickets Jira/Zendesk et diagnostic à distance : nos techniciens bilingues accompagnent vos utilisateurs SaaS, télécoms et e-commerce sans rupture.",
    hashtags: ['#SupportTechnique', '#Helpdesk', '#Zendesk', '#CasablancaTech'],
    initialLikes: 198,
    comments: [],
  },
  {
    id: 'post-campus',
    type: 'photo',
    image: '/src/assets/images/finashore_sidi_maarouf_campus_1797581723370.jpg',
    imageAlt:
      'Façade moderne du campus d’affaires Finashore à Sidi Maarouf Casablanca',
    aspectHint: 'landscape',
    title: 'Implantation stratégique à Sidi Maarouf, Casablanca',
    category: 'Campus & Accès',
    location: 'Lot. La Colline II, Sidi Maarouf',
    timeAgo: 'Il y a 2 semaines',
    caption:
      "Situé au cœur du premier hub d'affaires de Casablanca, notre site de Sidi Maarouf est desservi directement par le Tramway T1, la gare Casa-Sud à proximité et nos navettes collaborateurs.",
    hashtags: ['#SidiMaarouf', '#Casablanca', '#TramwayT1', '#Casanearshore'],
    initialLikes: 311,
    comments: [
      {
        id: 'c-5',
        author: 'Imane Tazi',
        role: 'Chargée RH',
        text: "Un emplacement idéal pour nos talents venant de tout le Grand Casablanca.",
        timeAgo: '1 sem',
      },
    ],
  },
  {
    id: 'post-academy',
    type: 'photo',
    image: '/src/assets/images/finashore_formation_academy_1797581721306.jpg',
    imageAlt:
      'Atelier de formation et onboarding au sein de Finashore Academy à Casablanca',
    aspectHint: 'portrait',
    isReel: true,
    title: 'Finashore Academy : intégration et coaching continu',
    category: 'Formation',
    location: 'Finashore Academy · Casablanca',
    timeAgo: 'Il y a 2 semaines',
    caption:
      "Parce qu'un conseiller bien accompagné devient un ambassadeur d'exception, notre académie interne forme chaque promotion aux techniques d'écoute, de négociation éthique et aux outils CRM.",
    hashtags: ['#FinashoreAcademy', '#Formation', '#EmploiCasablanca', '#Carrière'],
    initialLikes: 245,
    comments: [],
  },
  {
    id: 'post-multilingue',
    type: 'editorial',
    imageAlt: 'Hub multilingue Finashore Français Anglais Espagnol Arabe à Casablanca',
    aspectHint: 'square',
    editorialCard: {
      kicker: 'Couverture Internationale',
      headline: 'Hub Multilingue 24/7',
      metric: '4 Langues',
      subtext: 'Français natif · Anglais C1 · Espagnol · Arabe · Fuseau horaire CET aligné Europe',
      theme: 'azure',
    },
    title: 'Opérations 24/7 en Français, Anglais, Espagnol et Arabe',
    category: 'Multilingue',
    location: 'Casablanca · Europe & Afrique',
    timeAgo: 'Il y a 3 semaines',
    caption:
      'Grâce au fuseau horaire de Casablanca aligné sur Paris, Madrid et Londres, Finashore assure la continuité de votre relation client le soir, le week-end et les jours fériés.',
    hashtags: ['#Nearshore', '#Multilingue', '#Externalisation', '#Casablanca'],
    initialLikes: 176,
    comments: [],
  },
  {
    id: 'post-recrutement',
    type: 'editorial',
    imageAlt: 'Recrutement Finashore Sidi Maarouf CDI dès le premier jour',
    aspectHint: 'square',
    editorialCard: {
      kicker: 'Recrutement Casablanca',
      headline: 'CDI dès le 1er jour à Sidi Maarouf',
      metric: '45 Postes',
      subtext: 'Salaire motivant + primes non plafonnées · Mutuelle santé · Évolution interne',
      theme: 'slate',
    },
    title: 'Rejoignez Finashore : recrutement ouvert à Sidi Maarouf',
    category: 'Carrières',
    location: 'Sidi Maarouf, Casablanca',
    timeAgo: 'Il y a 1 mois',
    caption:
      "Vous maîtrisez le français ou l'anglais et aimez le contact humain ? Déposez votre candidature en 1 minute depuis notre onglet Carrières et rencontrez notre équipe RH cette semaine.",
    hashtags: ['#RecrutementCasablanca', '#EmploiSidiMaarouf', '#CentreDAppel', '#CDI'],
    initialLikes: 403,
    comments: [],
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'service-client',
    number: '01',
    title: 'Service Client Multicanal',
    summary:
      'Gestion complète de vos flux entrants par téléphone, email, chat en direct, réseaux sociaux et WhatsApp Business avec des équipes dédiées à votre marque.',
    deliverables: [
      'Accueil téléphonique personnalisé et gestion des réclamations',
      'Suivi de commandes, SAV, fidélisation et rétention client',
      'Couverture étendue 7j/7 et jours fériés sur mesure',
    ],
    proofMetric: '98,4 % CSAT',
    proofContext: 'Mesuré sur 42 000 interactions trimestrielles',
  },
  {
    id: 'televente',
    number: '02',
    title: 'Télévente & Développement Commercial',
    summary:
      'Campagnes d’acquisition B2B et B2C, qualification de prospects chauds, prise de rendez-vous qualifiés et reconquête de portefeuilles dormants.',
    deliverables: [
      'Prospection B2B ciblée et enrichissement CRM en continu',
      'Vente additionnelle (upsell / cross-sell) sur appels entrants',
      'Scripts consultatifs orientés transparence et conformité',
    ],
    proofMetric: '+34 % Conversion',
    proofContext: 'Progression moyenne constatée à 90 jours',
  },
  {
    id: 'support-technique',
    number: '03',
    title: 'Support Technique N1 & N2',
    summary:
      'Assistance technique structurée pour éditeurs SaaS, opérateurs télécoms, fintechs et plateformes e-commerce, connectée directement à vos outils de ticketing.',
    deliverables: [
      'Diagnostic pas-à-pas, escalade qualifiée et suivi Jira / Zendesk',
      'Onboarding technique des nouveaux clients professionnels',
      'Base de connaissances et amélioration continue des parcours',
    ],
    proofMetric: '86 % FCR',
    proofContext: 'Résolution dès le premier appel ou ticket',
  },
  {
    id: 'back-office',
    number: '04',
    title: 'Back-Office Digital & Conformité',
    summary:
      'Traitement sécurisé de dossiers clients, vérification documentaire KYC, modération de contenus et saisie structurée dans des environnements conformes RGPD.',
    deliverables: [
      'Contrôle de conformité documentaire et validation sous 4 h',
      'Environnement réseau cloisonné et charte sécurité ISO 27001',
      'Reporting quotidien automatisé et comités de pilotage',
    ],
    proofMetric: '99,6 % Précision',
    proofContext: 'Contrôle qualité par double échantillonnage',
  },
];

export const JOB_OFFERS: JobOffer[] = [
  {
    id: 'conseiller-client-fr',
    title: 'Conseiller Clientèle Francophone (Appels Entrants)',
    department: 'Relation Client',
    contract: 'CDI · Temps plein',
    languages: 'Français courant / C1',
    location: 'Sidi Maarouf, Casablanca',
    schedule: 'Horaires rotatifs · Transport assuré',
    highlights: [
      'CDI dès l’intégration avec CNSS et mutuelle complémentaire',
      'Rémunération fixe attractive + primes mensuelles de qualité',
      'Formation rémunérée à 100 % à la Finashore Academy',
    ],
  },
  {
    id: 'charge-televente-b2b',
    title: 'Chargé de Développement Commercial & Télévente B2B',
    department: 'Acquisition & Ventes',
    contract: 'CDI · Temps plein',
    languages: 'Français parfait · Anglais apprécié',
    location: 'Sidi Maarouf, Casablanca',
    schedule: 'Lundi au Vendredi · Week-ends off',
    highlights: [
      'Commissions déplafonnées et challenges hebdomadaires',
      'Portefeuille de leads qualifiés et CRM moderne',
      'Parcours d’évolution rapide vers Senior ou Team Leader',
    ],
  },
  {
    id: 'technicien-support-n1',
    title: 'Technicien Support Client & Helpdesk N1/N2',
    department: 'Tech & SaaS Support',
    contract: 'CDI · Temps plein',
    languages: 'Français & Anglais B2/C1',
    location: 'Sidi Maarouf, Casablanca',
    schedule: '44 h / semaine · Shifts planifiés',
    highlights: [
      'Accompagnement de clients européens sur solutions cloud',
      'Environnement double écran et outils Zendesk / Jira',
      'Prime technique dédiée et certification interne',
    ],
  },
  {
    id: 'superviseur-plateau',
    title: 'Superviseur / Team Leader Relation Client',
    department: 'Management Opérationnel',
    contract: 'CDI · Temps plein',
    languages: 'Français C1/C2 · Maîtrise KPI',
    location: 'Sidi Maarouf, Casablanca',
    schedule: 'Temps plein · Cadre',
    highlights: [
      'Pilotage d’une équipe de 12 à 18 conseillers à Sidi Maarouf',
      'Animation des briefings, coaching et calibrage qualité',
      'Package cadre complet avec avantages sociaux étendus',
    ],
  },
];

export const SEO_FAQS: FaqItem[] = [
  {
    question: 'Où se trouve exactement le centre d’appel Finashore à Casablanca ?',
    answer:
      'Finashore est situé au Lotissement La Colline II à Sidi Maarouf, Casablanca (20270), au cœur du quartier d’affaires, à quelques minutes à pied de la ligne T1 du tramway et à proximité immédiate de Casanearshore.',
  },
  {
    question: 'Quels secteurs accompagne Finashore en externalisation BPO ?',
    answer:
      'Nos équipes à Casablanca accompagnent les entreprises de la finance et assurance, du e-commerce, des télécoms, du SaaS B2B, de la mobilité et du tourisme sur leurs besoins de service client, télévente et back-office.',
  },
  {
    question: 'Comment garantissez-vous la sécurité des données clients (RGPD) ?',
    answer:
      'Nos plateaux de Sidi Maarouf fonctionnent selon les standards ISO 27001 : postes sécurisés sans périphériques USB, accès VPN dédiés, contrôle biométrique des salles et formation continue de nos équipes à la protection des données.',
  },
  {
    question: 'Comment postuler chez Finashore à Sidi Maarouf ?',
    answer:
      'Sélectionnez un poste dans l’onglet Carrières ou utilisez directement le formulaire de candidature ci-dessous. Notre équipe RH à Casablanca répond sous 48 heures ouvrées.',
  },
];
