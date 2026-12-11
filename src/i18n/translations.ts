import { Language } from '../types/models';

export const UI_COPY: Record<
  Language,
  {
    nav: {
      home: string;
      services: string;
      portfolio: string;
      about: string;
      contact: string;
      admin: string;
      requestQuote: string;
    };
    hero: {
      kicker: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
      hqLabel: string;
      groupLabel: string;
      marketLabel: string;
      pillars: { label: string; value: string }[];
    };
    about: {
      kicker: string;
      title: string;
      lead: string;
      body: string;
      visionTitle: string;
      visionBody: string;
      stats: { number: string; label: string }[];
    };
    servicesSection: {
      kicker: string;
      title: string;
      subtitle: string;
      viewDetails: string;
      requestQuote: string;
      allServicesBtn: string;
      backToHome: string;
      benefitsTitle: string;
      deliverablesTitle: string;
      otherServicesTitle: string;
    };
    advantages: {
      kicker: string;
      title: string;
      items: { title: string; desc: string }[];
    };
    method: {
      kicker: string;
      title: string;
      subtitle: string;
      steps: { num: string; title: string; desc: string }[];
    };
    clients: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    portfolio: {
      kicker: string;
      title: string;
      subtitle: string;
      demoNotice: string;
      demoBadge: string;
      liveBadge: string;
      filterAll: string;
      openDemo: string;
      categories: Record<string, string>;
    };
    ctaBand: {
      title: string;
      subtitle: string;
      button: string;
      whatsappBtn: string;
    };
    quote: {
      kicker: string;
      title: string;
      subtitle: string;
      serviceLabel: string;
      clientTypeLabel: string;
      nameLabel: string;
      emailLabel: string;
      phoneLabel: string;
      companyLabel: string;
      budgetLabel: string;
      timelineLabel: string;
      descriptionLabel: string;
      descriptionPlaceholder: string;
      submitBtn: string;
      submitting: string;
      successTitle: string;
      successBody: string;
      referenceLabel: string;
      newQuoteBtn: string;
      budgets: string[];
      timelines: string[];
      validationError: string;
    };
    contact: {
      kicker: string;
      title: string;
      subtitle: string;
      directChannelsTitle: string;
      whatsappAction: string;
      callAction: string;
      emailAction: string;
      mpesaLabel: string;
      hqTitle: string;
      formTitle: string;
      nameLabel: string;
      emailLabel: string;
      phoneLabel: string;
      subjectLabel: string;
      messageLabel: string;
      sendBtn: string;
      sending: string;
      successMsg: string;
    };
    payments: {
      kicker: string;
      title: string;
      subtitle: string;
      honestNoticeTitle: string;
      honestNoticeBody: string;
      mpesaTitle: string;
      mpesaNote: string;
    };
    footer: {
      tagline: string;
      navigationTitle: string;
      servicesTitle: string;
      contactTitle: string;
      legalNote: string;
      adminAccess: string;
    };
    admin: {
      title: string;
      subtitle: string;
      loginTitle: string;
      loginDesc: string;
      loginButton: string;
      logoutButton: string;
      unauthorizedTitle: string;
      unauthorizedDesc: string;
      backToSite: string;
      seedDefaultsBtn: string;
      seedSuccess: string;
      tabs: {
        overview: string;
        quotes: string;
        messages: string;
        clients: string;
        services: string;
        portfolio: string;
        content: string;
        media: string;
        payments: string;
        team: string;
      };
      kpis: {
        totalVisits: string;
        quoteRequests: string;
        unreadMessages: string;
        activeClients: string;
      };
      readOnlyWarning: string;
    };
  }
> = {
  fr: {
    nav: {
      home: 'Accueil',
      services: 'Services',
      portfolio: 'Réalisations',
      about: 'À propos',
      contact: 'Contact',
      admin: 'Admin',
      requestQuote: 'Demander un devis',
    },
    hero: {
      kicker: 'ANGELO GROUP · KINSHASA & INTERNATIONAL',
      headline: 'Je construis le futur numérique.',
      subheadline:
        'Avec ANGELO WEB, j’aide les entreprises, les commerces et les particuliers à Kinshasa à avoir un site web professionnel simple, rapide et efficace.',
      primaryCta: 'Demander un devis',
      secondaryCta: 'Voir mes 3 offres',
      hqLabel: 'Siège : Kinshasa, RDC',
      groupLabel: 'Groupe mère : ANGELO GROUP',
      marketLabel: 'Kinshasa & International',
      pillars: [
        { label: 'Offres', value: 'Sites Web & Boutiques' },
        { label: 'Prix clairs', value: 'De 150 $ à 400 $' },
        { label: 'Présence', value: 'Kinshasa & International' },
        { label: 'Langues', value: 'Sites Français / Anglais' },
      ],
    },
    about: {
      kicker: 'À PROPOS',
      title: 'Des sites web simples, beaux et professionnels créés depuis Kinshasa.',
      lead: 'Avec ANGELO WEB, j’accompagne les boutiques, PME, restaurants, salons, églises et écoles de Kinshasa pour réussir leur présence sur internet.',
      body: 'Je crée des sites vitrines et des boutiques simples adaptés aux téléphones Android, iPhone, tablettes et ordinateurs. Mes 3 offres sont claires et sans surprise : 150 $, 200 $ ou 400 $ selon ce dont vous avez besoin.',
      visionTitle: 'Mon engagement',
      visionBody:
        'Permettre à chaque commerce et entreprise à Kinshasa d’avoir un site web propre, visible sur Google et connecté à son WhatsApp pour gagner plus de clients.',
      stats: [
        { number: '3', label: 'Offres claires et simples' },
        { number: '150 $', label: 'Boutique simple avec WhatsApp' },
        { number: '400 $', label: 'Site complet clé en main' },
        { number: '+243', label: 'Basé à Kinshasa, RDC' },
      ],
    },
    servicesSection: {
      kicker: 'MES 3 OFFRES',
      title: 'Trois offres simples et claires pour votre site web.',
      subtitle:
        'Choisissez la formule qui correspond à votre budget à Kinshasa. Cliquez sur une offre pour voir tout ce qui est inclus.',
      viewDetails: 'Voir les détails',
      requestQuote: 'Choisir cette offre',
      allServicesBtn: 'Voir les 3 offres',
      backToHome: 'Retour à l’accueil',
      benefitsTitle: 'Ce que cette offre vous apporte',
      deliverablesTitle: 'Ce qui est inclus',
      otherServicesTitle: 'Mes autres offres ANGELO WEB',
    },
    advantages: {
      kicker: 'POURQUOI ANGELO WEB',
      title: 'Des prix clairs et un service de confiance à Kinshasa.',
      items: [
        {
          title: 'Prix fixes et transparents',
          desc: 'Pas de frais cachés : 400 $ pour le site complet, 200 $ pour le site vitrine seul ou 150 $ pour la boutique simple.',
        },
        {
          title: 'Parfait sur téléphone et ordinateur',
          desc: 'Vos clients à Kinshasa consultent facilement votre site sur Android, iPhone, tablette et ordinateur, même avec une connexion mobile.',
        },
        {
          title: 'Commandes et messages sur WhatsApp',
          desc: 'J’intègre votre lien WhatsApp pour que vos clients vous écrivent directement en un seul clic.',
        },
        {
          title: 'Disponible à Kinshasa',
          desc: 'Vous parlez directement avec moi, Ange Kisui, par téléphone ou WhatsApp.',
        },
      ],
    },
    method: {
      kicker: 'COMMENT ÇA MARCHE',
      title: 'Votre site prêt en quatre étapes simples.',
      subtitle: 'Un accompagnement clair du premier contact jusqu’à la mise en ligne.',
      steps: [
        {
          num: '01',
          title: 'Choix de l’offre',
          desc: 'Vous choisissez entre Site Complet (400 $), Site Vitrine (200 $) ou Boutique Simple (150 $) et vous m’envoyez vos informations.',
        },
        {
          num: '02',
          title: 'Création du design',
          desc: 'Je prépare la présentation avec votre nom, vos couleurs, vos photos, vos textes et vos coordonnées.',
        },
        {
          num: '03',
          title: 'Vérification sur mobile & PC',
          desc: 'Je vérifie que tout fonctionne bien sur téléphone, tablette et ordinateur, avec vos boutons WhatsApp et contact.',
        },
        {
          num: '04',
          title: 'Mise en ligne',
          desc: "Pour le Site Complet à 400$, j'installe votre nom de domaine, votre hébergement 1 an et je mets votre site sur Google.",
        },
      ],
    },
    clients: {
      kicker: 'MES CLIENTS',
      title: 'Pour qui je travaille ?',
      subtitle:
        'Je crée des sites simples et clairs pour les petits commerces à Kinshasa.',
    },
    portfolio: {
      kicker: 'RÉALISATIONS & DÉMONSTRATIONS',
      title: 'Vitrine technologique et modèles de référence.',
      subtitle:
        'Par souci d’authenticité, les modèles ci-dessous sont explicitement identifiés comme démonstrations techniques jusqu’à la publication de projets clients validés.',
      demoNotice:
        'Transparence : Aucune fausse référence client n’est affichée. Les exemples marqués « Démonstration » illustrent mes modèles prêts à être adaptés à votre activité.',
      demoBadge: 'Démonstration',
      liveBadge: 'Projet livré',
      filterAll: 'Tous',
      openDemo: 'Voir la démonstration',
      categories: {
        web: 'Sites Web',
        ecommerce: 'E-Commerce',
        software: 'Logiciels',
        mobile: 'Mobile',
        saas: 'SaaS',
        ai: 'IA & Automatisation',
      },
    },
    ctaBand: {
      title: 'Prêt à lancer votre prochain projet numérique ?',
      subtitle:
        'Obtenez une réponse claire, un délai réaliste et un devis détaillé directement auprès d’Ange Kisui.',
      button: 'Démarrer une demande de devis',
      whatsappBtn: 'Échanger sur WhatsApp (+243)',
    },
    quote: {
      kicker: 'DEMANDE DE DEVIS',
      title: 'Décrivez votre projet.',
      subtitle:
        'Remplissez le formulaire et envoyez directement votre demande sur mon WhatsApp pour recevoir une réponse rapide.',
      serviceLabel: 'Offre recherchée',
      clientTypeLabel: 'Votre activité',
      nameLabel: 'Nom complet',
      emailLabel: 'Adresse e-mail',
      phoneLabel: 'Téléphone / WhatsApp (optionnel)',
      companyLabel: 'Entreprise / Boutique (optionnel)',
      budgetLabel: 'Budget approximatif',
      timelineLabel: 'Délai souhaité',
      descriptionLabel: 'Détails du projet (optionnel)',
      descriptionPlaceholder:
        'Précisez votre activité, ce que vous souhaitez montrer sur votre site ou vos besoins particuliers...',
      submitBtn: 'Envoyer sur WhatsApp',
      submitting: 'Ouverture de WhatsApp...',
      successTitle: 'Demande de devis prête sur WhatsApp',
      successBody:
        'Votre message WhatsApp est prêt avec votre référence. Si WhatsApp ne s’est pas ouvert automatiquement, cliquez sur le bouton ci-dessous.',
      referenceLabel: 'Référence de suivi',
      newQuoteBtn: 'Faire une autre demande',
      budgets: [
        '400 $ — Site complet (avec domaine, hébergement 1 an & Google)',
        '200 $ — Site vitrine seulement',
        '150 $ — Boutique simple (catalogue & WhatsApp)',
        'Autre budget (à préciser)',
      ],
      timelines: [
        'Urgent (< 1 semaine)',
        '1 à 2 semaines',
        '2 à 4 semaines',
        '1 mois et plus',
        'À définir ensemble',
      ],
      validationError: 'Veuillez saisir votre nom complet (au moins 2 caractères).',
    },
    contact: {
      kicker: 'CONTACT DIRECT',
      title: 'Échangez directement avec Ange Kisui à Kinshasa.',
      subtitle:
        'Je réponds aux demandes locales et internationales par téléphone, WhatsApp ou message direct.',
      directChannelsTitle: 'Canaux officiels (RDC +243)',
      whatsappAction: 'Contacter sur WhatsApp',
      callAction: 'Appeler directement',
      emailAction: 'Envoyer un e-mail',
      mpesaLabel: 'Compte marchand / M-Pesa',
      hqTitle: 'Siège social',
      formTitle: 'Envoyer un message direct',
      nameLabel: 'Votre nom',
      emailLabel: 'Votre e-mail',
      phoneLabel: 'Téléphone / WhatsApp (optionnel)',
      subjectLabel: 'Objet du message',
      messageLabel: 'Votre message',
      sendBtn: 'Envoyer sur WhatsApp',
      sending: 'Ouverture de WhatsApp...',
      successMsg: 'Votre message WhatsApp est prêt. Si WhatsApp ne s’est pas ouvert automatiquement, utilisez le bouton ci-dessous.',
    },
    payments: {
      kicker: 'INFRASTRUCTURE DE PAIEMENT',
      title: 'Architecture modulaire Mobile Money & Cartes Internationales.',
      subtitle:
        'Conçue pour intégrer M-Pesa, Orange Money, Airtel Money, Visa et Mastercard via des prestataires de paiement certifiés.',
      honestNoticeTitle: 'Politique de sécurité et de transparence transactionnelle',
      honestNoticeBody:
        'Aucun paiement n’est simulé côté client. Une transaction n’est déclarée confirmée qu’après réception d’une confirmation cryptographique du prestataire de paiement (API / Webhook serveur). Numéro M-Pesa officiel : 0813903512.',
      mpesaTitle: 'Numéro M-Pesa officiel',
      mpesaNote: 'Activation des paiements en ligne automatisés dès configuration des clés API marchands sur serveur sécurisé.',
    },
    footer: {
      tagline: 'BUILDING THE DIGITAL FUTURE. Filiale d’ANGELO GROUP basée à Kinshasa, au service du marché international.',
      navigationTitle: 'Navigation',
      servicesTitle: 'Expertises clés',
      contactTitle: 'Coordonnées',
      legalNote: 'Architecture évolutive & sécurité des données.',
      adminAccess: 'Espace Administrateur',
    },
    admin: {
      title: 'Console d’Administration ANGELO WEB',
      subtitle: 'Pilotage des devis, clients, contenus bilingues, portfolio, paiements et statistiques.',
      loginTitle: 'Accès Administrateur Sécurisé',
      loginDesc:
        'Connectez-vous avec votre compte Google autorisé. Aucun mot de passe n’est stocké dans le code public ; les droits sont vérifiés côté serveur par les règles Firestore.',
      loginButton: 'Se connecter avec Google',
      logoutButton: 'Déconnexion',
      unauthorizedTitle: 'Accès restreint',
      unauthorizedDesc:
        'Votre compte n’est pas encore habilité dans la liste des administrateurs ANGELO WEB. Contactez un Super Administrateur pour obtenir un rôle.',
      backToSite: 'Retour au site public',
      seedDefaultsBtn: 'Initialiser les données par défaut dans Firestore',
      seedSuccess: 'Services et démonstrations synchronisés dans Firestore.',
      tabs: {
        overview: 'Tableau de bord',
        quotes: 'Demandes de devis',
        messages: 'Messages',
        clients: 'Clients',
        services: 'Services',
        portfolio: 'Portfolio',
        content: 'Contenus FR / EN',
        media: 'Images & Médias',
        payments: 'Paiements',
        team: 'Rôles & Équipe',
      },
      kpis: {
        totalVisits: 'Événements enregistrés',
        quoteRequests: 'Demandes de devis',
        unreadMessages: 'Messages non lus',
        activeClients: 'Clients suivis',
      },
      readOnlyWarning: 'Mode Lecture seule (Viewer) : vous pouvez consulter les données sans les modifier.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      portfolio: 'Portfolio',
      about: 'About',
      contact: 'Contact',
      admin: 'Admin',
      requestQuote: 'Request a Quote',
    },
    hero: {
      kicker: 'ANGELO GROUP · KINSHASA & INTERNATIONAL',
      headline: 'I am building the digital future.',
      subheadline:
        'With ANGELO WEB, I help businesses, shops, and individuals in Kinshasa build a clean, fast, and effective website.',
      primaryCta: 'Request a Quote',
      secondaryCta: 'View My 3 Offers',
      hqLabel: 'HQ: Kinshasa, DRC',
      groupLabel: 'Parent Group: ANGELO GROUP',
      marketLabel: 'Kinshasa & International',
      pillars: [
        { label: 'Offers', value: 'Websites & Online Shops' },
        { label: 'Clear Pricing', value: 'From $150 to $400' },
        { label: 'Reach', value: 'Kinshasa & International' },
        { label: 'Languages', value: 'French / English Sites' },
      ],
    },
    about: {
      kicker: 'ABOUT',
      title: 'Simple, modern, and affordable websites built from Kinshasa.',
      lead: 'With ANGELO WEB, I help shops, SMEs, restaurants, salons, churches, and schools in Kinshasa build a strong online presence.',
      body: 'I create showcase websites and simple catalog shops that work smoothly on Android, iPhone, tablet, and desktop. My 3 offers are simple and transparent: $150, $200, or $400.',
      visionTitle: 'My Commitment',
      visionBody:
        'Helping every shop and business in Kinshasa get a clean website visible on Google and connected to WhatsApp.',
      stats: [
        { number: '3', label: 'Simple, clear packages' },
        { number: '$150', label: 'Simple shop with WhatsApp' },
        { number: '$400', label: 'Complete turnkey website' },
        { number: '+243', label: 'Based in Kinshasa, DRC' },
      ],
    },
    servicesSection: {
      kicker: 'MY 3 OFFERS',
      title: 'Three clear, transparent packages for your website.',
      subtitle:
        'Choose the offer that fits your needs and budget in Kinshasa. Click any package to view everything included.',
      viewDetails: 'View details',
      requestQuote: 'Choose this offer',
      allServicesBtn: 'View all 3 offers',
      backToHome: 'Back to home',
      benefitsTitle: 'Key Benefits',
      deliverablesTitle: 'What Is Included',
      otherServicesTitle: 'My Other ANGELO WEB Offers',
    },
    advantages: {
      kicker: 'WHY ANGELO WEB',
      title: 'Clear pricing and trusted support in Kinshasa.',
      items: [
        {
          title: 'Fixed, Transparent Pricing',
          desc: 'No hidden costs: $400 for a complete website, $200 for a showcase site only, or $150 for a simple catalog shop.',
        },
        {
          title: 'Built for Phone & Desktop',
          desc: 'Your site loads fast and displays cleanly on Android, iPhone, tablets, and desktop computers.',
        },
        {
          title: 'Direct WhatsApp Inquiries',
          desc: 'I connect your WhatsApp link so customers can message or order from you in one tap.',
        },
        {
          title: 'Available in Kinshasa',
          desc: 'You speak directly with me, Ange Kisui, by phone or WhatsApp.',
        },
      ],
    },
    method: {
      kicker: 'HOW IT WORKS',
      title: 'Your website ready in four simple steps.',
      subtitle: 'Clear guidance from your first inquiry to launch day.',
      steps: [
        {
          num: '01',
          title: 'Choose Your Offer',
          desc: 'Pick Complete Website ($400), Showcase Only ($200), or Simple Shop ($150) and send me your details.',
        },
        {
          num: '02',
          title: 'Website Design',
          desc: 'I design your pages with your brand name, colors, photos, text, and contact details.',
        },
        {
          num: '03',
          title: 'Mobile & Desktop Check',
          desc: 'I check that everything works smoothly on phones, tablets, and computers along with your WhatsApp and contact buttons.',
        },
        {
          num: '04',
          title: 'Launch Online',
          desc: 'For the $400 Complete Website, I configure your domain name, 1-year hosting, and put your site on Google.',
        },
      ],
    },
    clients: {
      kicker: 'MY CLIENTS',
      title: 'Who do I work for?',
      subtitle:
        'I create simple, clear websites for small businesses in Kinshasa.',
    },
    portfolio: {
      kicker: 'PORTFOLIO & SHOWCASES',
      title: 'Website showcase and reference models.',
      subtitle:
        'In full transparency, the examples below are explicitly marked as technical demonstrations until replaced by verified client projects.',
      demoNotice:
        'Transparency Policy: No fabricated client work is displayed. Items labeled "Demonstration" illustrate my ready-to-adapt blueprints.',
      demoBadge: 'Demonstration',
      liveBadge: 'Delivered Project',
      filterAll: 'All',
      openDemo: 'View demonstration',
      categories: {
        web: 'Websites',
        ecommerce: 'E-Commerce',
        software: 'Software',
        mobile: 'Mobile',
        saas: 'SaaS',
        ai: 'AI & Automation',
      },
    },
    ctaBand: {
      title: 'Ready to launch your next website?',
      subtitle:
        'Get a clear response, realistic timeline, and detailed quote directly from Ange Kisui.',
      button: 'Start a Quote Request',
      whatsappBtn: 'Chat on WhatsApp (+243)',
    },
    quote: {
      kicker: 'REQUEST A QUOTE',
      title: 'Tell me about your project.',
      subtitle:
        'Fill out the form and send your quote request directly to my WhatsApp for a fast reply.',
      serviceLabel: 'Required Offer',
      clientTypeLabel: 'Your Business Type',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      phoneLabel: 'Phone / WhatsApp (optional)',
      companyLabel: 'Company / Shop (optional)',
      budgetLabel: 'Approximate Budget',
      timelineLabel: 'Target Timeline',
      descriptionLabel: 'Project Details (optional)',
      descriptionPlaceholder:
        'Describe your business, what you want to display on your site, or any specific needs...',
      submitBtn: 'Send on WhatsApp',
      submitting: 'Opening WhatsApp...',
      successTitle: 'Quote Request Ready on WhatsApp',
      successBody:
        'Your WhatsApp message is ready with your reference. If WhatsApp did not open automatically, click the button below.',
      referenceLabel: 'Tracking Reference',
      newQuoteBtn: 'Send another request',
      budgets: [
        '$400 — Complete Website (Domain, 1-Yr Hosting & Google)',
        '$200 — Showcase Website Only',
        '$150 — Simple Online Shop (Catalog & WhatsApp)',
        'Other budget (to specify)',
      ],
      timelines: [
        'Urgent (< 1 week)',
        '1 to 2 weeks',
        '2 to 4 weeks',
        '1+ month',
        'To be defined together',
      ],
      validationError: 'Please enter your full name (at least 2 characters).',
    },
    contact: {
      kicker: 'DIRECT CONTACT',
      title: 'Connect directly with Ange Kisui in Kinshasa.',
      subtitle:
        'I respond promptly to local and international inquiries via direct call, WhatsApp, or message.',
      directChannelsTitle: 'Official Channels (DRC +243)',
      whatsappAction: 'Message on WhatsApp',
      callAction: 'Call Directly',
      emailAction: 'Send an Email',
      mpesaLabel: 'Official M-Pesa Account',
      hqTitle: 'Headquarters',
      formTitle: 'Send a Direct Message',
      nameLabel: 'Your Name',
      emailLabel: 'Your Email',
      phoneLabel: 'Phone / WhatsApp (optional)',
      subjectLabel: 'Subject',
      messageLabel: 'Message',
      sendBtn: 'Send on WhatsApp',
      sending: 'Opening WhatsApp...',
      successMsg: 'Your WhatsApp message is ready. If WhatsApp did not open automatically, use the button below.',
    },
    payments: {
      kicker: 'PAYMENT ARCHITECTURE',
      title: 'Modular foundation for Mobile Money & International Cards.',
      subtitle:
        'Designed for progressive integration with M-Pesa, Orange Money, Airtel Money, Visa, and Mastercard via certified payment providers.',
      honestNoticeTitle: 'Transaction Security & Verification Policy',
      honestNoticeBody:
        'Payments are never simulated client-side. A transaction is only marked confirmed after cryptographic callback verification from the payment provider. Official M-Pesa number: 0813903512.',
      mpesaTitle: 'Official M-Pesa Number',
      mpesaNote: 'Automated online checkout activates once merchant API credentials are configured on the backend server.',
    },
    footer: {
      tagline: 'BUILDING THE DIGITAL FUTURE. An ANGELO GROUP technology company headquartered in Kinshasa, serving international clients.',
      navigationTitle: 'Navigation',
      servicesTitle: 'Core Capabilities',
      contactTitle: 'Contact Details',
      legalNote: 'Scalable architecture & hardened data security.',
      adminAccess: 'Admin Console',
    },
    admin: {
      title: 'ANGELO WEB Admin Console',
      subtitle: 'Manage quote requests, clients, bilingual CMS content, portfolio, payments, and analytics.',
      loginTitle: 'Secure Administrator Access',
      loginDesc:
        'Sign in with your authorized Google account. No passwords or secrets exist in client code; permissions are enforced server-side by Firestore security rules.',
      loginButton: 'Sign in with Google',
      logoutButton: 'Sign out',
      unauthorizedTitle: 'Restricted Access',
      unauthorizedDesc:
        'Your account is not yet authorized in the ANGELO WEB administrator directory. Contact a Super Admin to assign your role.',
      backToSite: 'Return to Public Site',
      seedDefaultsBtn: 'Initialize Default Catalog in Firestore',
      seedSuccess: 'Default services and demonstration showcases synchronized to Firestore.',
      tabs: {
        overview: 'Dashboard',
        quotes: 'Quote Requests',
        messages: 'Messages',
        clients: 'Clients',
        services: 'Services',
        portfolio: 'Portfolio',
        content: 'Content FR / EN',
        media: 'Images & Media',
        payments: 'Payments',
        team: 'Roles & Team',
      },
      kpis: {
        totalVisits: 'Recorded Events',
        quoteRequests: 'Quote Requests',
        unreadMessages: 'Unread Messages',
        activeClients: 'Tracked Clients',
      },
      readOnlyWarning: 'Viewer Role Active: You have read-only inspection access.',
    },
  },
};
