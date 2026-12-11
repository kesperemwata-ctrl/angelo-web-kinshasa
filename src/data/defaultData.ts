import { ClientSegment, PaymentProvider, PortfolioProject, ServiceItem } from '../types/models';

export const COMPANY_INFO = {
  name: 'ANGELO WEB',
  parentGroup: 'ANGELO GROUP',
  slogan: 'BUILDING THE DIGITAL FUTURE.',
  hqFr: 'Kinshasa, République démocratique du Congo',
  hqEn: 'Kinshasa, Democratic Republic of the Congo',
  marketFr: 'Marché International',
  marketEn: 'International Market',
  email: 'angelowebkisui@gmail.com',
  phoneDisplay: '0813903512',
  phoneInternational: '+243813903512',
  whatsappUrl: 'https://wa.me/243813903512',
  whatsappQuoteUrlFr:
    'https://wa.me/243813903512?text=Bonjour%20ANGELO%20WEB%2C%20je%20veux%20un%20devis%20pour%20mon%20projet.',
  whatsappQuoteUrlEn:
    'https://wa.me/243813903512?text=Hello%20ANGELO%20WEB%2C%20I%20would%20like%20a%20quote%20for%20my%20project.',
  telUrl: 'tel:+243813903512',
  mpesaNumber: '0813903512',
};

export const GENERATED_MEDIA = {
  heroArchitecture: '/src/assets/images/hero_angelo_architecture_1796988293673.jpg',
  aboutStudio: '/src/assets/images/about_kinshasa_hub_1796988295715.jpg',
  serviceWebPlatforms: '/src/assets/images/service_web_platforms_1796988297461.jpg',
  serviceSoftwareAi: '/src/assets/images/service_software_ai_1796988296651.jpg',
  portfolioEnterprise: '/src/assets/images/portfolio_demo_enterprise_1796988294280.jpg',
  portfolioSaas: '/src/assets/images/portfolio_demo_saas_1796988297632.jpg',
};

export const CLIENT_SEGMENTS: {
  id: ClientSegment;
  labelFr: string;
  labelEn: string;
  descFr: string;
  descEn: string;
}[] = [
  {
    id: 'retail',
    labelFr: 'Boutiques et Shops',
    labelEn: 'Shops & Boutiques',
    descFr: 'Boutique simple avec catalogue produits, prix et bouton WhatsApp pour recevoir les commandes.',
    descEn: 'Simple online shop with product catalog, prices, and WhatsApp order button.',
  },
  {
    id: 'sme',
    labelFr: 'PME',
    labelEn: 'SMEs',
    descFr: 'Site vitrine clair pour attirer plus de clients à Kinshasa et être visible sur Google.',
    descEn: 'Clear showcase website to attract more customers in Kinshasa and appear on Google.',
  },
  {
    id: 'hospitality',
    labelFr: 'Restaurants',
    labelEn: 'Restaurants',
    descFr: 'Présentation de vos plats, menus, horaires et contact direct sur WhatsApp pour commander ou réserver.',
    descEn: 'Showcase dishes, menus, and direct WhatsApp contact for easy orders and bookings.',
  },
  {
    id: 'individual',
    labelFr: 'Salons',
    labelEn: 'Salons & Beauty',
    descFr: 'Présentation de vos prestations de coiffure ou beauté avec photos et prise de rendez-vous sur WhatsApp.',
    descEn: 'Showcase beauty and hair services with photos and direct WhatsApp booking.',
  },
  {
    id: 'institution',
    labelFr: 'Églises',
    labelEn: 'Churches',
    descFr: 'Présentation des cultes, programmes, annonces et coordonnées pour rester connecté avec les fidèles.',
    descEn: 'Share service times, programs, announcements, and direct contact details.',
  },
  {
    id: 'startup',
    labelFr: 'Écoles',
    labelEn: 'Schools',
    descFr: 'Site clair pour présenter les sections, inscriptions, contacts et informations utiles aux parents.',
    descEn: 'Clear website to present classes, admissions, and key information for parents.',
  },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'site-complet',
    slug: 'site-complet',
    order: 1,
    iconName: 'Globe',
    imageUrl: GENERATED_MEDIA.heroArchitecture,
    titleFr: 'SITE COMPLET - 400$',
    titleEn: 'COMPLETE WEBSITE - $400',
    shortDescFr:
      'Site vitrine + Nom de domaine + Hébergement 1 an + Mise sur Google.',
    shortDescEn:
      'Showcase website + Domain name + 1-year hosting + Google indexing.',
    fullDescFr:
      'Votre site web clé en main pour votre entreprise ou activité à Kinshasa. Tout est compris dans cette offre à 400$ : création de votre site vitrine professionnel, achat et configuration de votre nom de domaine, hébergement rapide pendant 1 an et mise sur Google pour que vos clients vous trouvent facilement.',
    fullDescEn:
      'Your turnkey website for your business in Kinshasa. Everything is included at $400: professional showcase website design, domain name setup, 1 year of fast hosting, and Google indexing so customers find you easily.',
    benefitsFr: [
      'Site vitrine complet prêt à présenter votre activité',
      'Nom de domaine inclus pour votre adresse internet',
      'Hébergement web sécurisé inclus pendant 1 an',
      'Mise sur Google pour être visible dans les recherches',
    ],
    benefitsEn: [
      'Complete showcase website ready to present your business',
      'Domain name included for your web address',
      'Secure web hosting included for 1 year',
      'Google indexing so customers can search and find you',
    ],
    deliverablesFr: [
      'Site vitrine adapté aux téléphones, tablettes et ordinateurs',
      'Nom de domaine configuré (1 an)',
      'Hébergement actif pendant 1 an avec certificat SSL',
      'Mise en ligne et indexation sur Google',
    ],
    deliverablesEn: [
      'Responsive website for phones, tablets, and computers',
      'Configured domain name (1 year)',
      'Active 1-year hosting with SSL security certificate',
      'Launch and Google search indexing',
    ],
    published: true,
  },
  {
    id: 'site-vitrine-seulement',
    slug: 'site-vitrine-seulement',
    order: 2,
    iconName: 'Layers',
    imageUrl: GENERATED_MEDIA.serviceWebPlatforms,
    titleFr: 'SITE VITRINE SEULEMENT - 200$',
    titleEn: 'SHOWCASE WEBSITE ONLY - $200',
    shortDescFr:
      'Site vitrine seul, sans nom de domaine, sans hébergement.',
    shortDescEn:
      'Showcase website only, without domain name or hosting.',
    fullDescFr:
      'Une solution simple à 200$ si vous avez déjà votre nom de domaine et votre hébergement, ou si vous préférez les acheter vous-même séparément. Je crée votre site vitrine moderne pour présenter vos services, vos photos et votre bouton de contact WhatsApp sur téléphone et ordinateur.',
    fullDescEn:
      'A simple $200 solution if you already have your own domain name and hosting or prefer to purchase them separately. I create your modern showcase website ready for phones and computers.',
    benefitsFr: [
      'Site vitrine professionnel à prix accessible (200$)',
      'Affichage propre sur Android, iPhone, tablette et PC',
      'Formulaire de contact et lien WhatsApp direct inclus',
      'Sans nom de domaine ni hébergement (à prévoir à part)',
    ],
    benefitsEn: [
      'Professional showcase website at an accessible price ($200)',
      'Clean layout on Android, iPhone, tablet, and desktop',
      'Contact form and direct WhatsApp link included',
      'No domain name or hosting included (provided separately)',
    ],
    deliverablesFr: [
      'Site vitrine complet prêt à être mis en ligne',
      'Pages d’accueil, présentation, services et contact',
      'Compatibilité complète mobile et ordinateur',
      'Code propre prêt à installer sur votre hébergement',
    ],
    deliverablesEn: [
      'Complete showcase website ready to deploy',
      'Home, about, services, and contact sections',
      'Full mobile and desktop compatibility',
      'Clean files ready for your hosting account',
    ],
    published: true,
  },
  {
    id: 'boutique-simple',
    slug: 'boutique-simple',
    order: 3,
    iconName: 'ShoppingBag',
    imageUrl: GENERATED_MEDIA.portfolioEnterprise,
    titleFr: 'BOUTIQUE SIMPLE - 150$',
    titleEn: 'SIMPLE ONLINE SHOP - $150',
    shortDescFr:
      'Boutique avec catalogue et bouton WhatsApp, sans hébergement et sans nom de domaine.',
    shortDescEn:
      'Product catalog store with WhatsApp button, without hosting or domain name.',
    fullDescFr:
      'L’offre idéale à 150$ pour les commerces, vendeurs et boutiques à Kinshasa qui veulent montrer leurs produits avec photos et prix, et recevoir directement les commandes des clients sur WhatsApp. Cette formule comprend la création de la boutique avec catalogue et bouton WhatsApp, sans hébergement et sans nom de domaine.',
    fullDescEn:
      'The ideal $150 package for shops and merchants in Kinshasa who want to display products with photos and prices and receive customer orders directly on WhatsApp. Hosting and domain name are not included.',
    benefitsFr: [
      'Catalogue clair avec photos, descriptions et prix',
      'Bouton WhatsApp sur chaque produit pour commander vite',
      'Facile à ouvrir sur téléphone Android et iPhone',
      'Sans hébergement et sans nom de domaine (offre à 150$)',
    ],
    benefitsEn: [
      'Clear catalog with product photos, descriptions, and prices',
      'WhatsApp button on every product for fast ordering',
      'Fast and easy browsing on Android and iPhone',
      'Without hosting or domain name ($150 package)',
    ],
    deliverablesFr: [
      'Boutique en ligne avec catalogue organisé',
      'Bouton de commande directe vers votre WhatsApp',
      'Design responsive pour téléphone, tablette et PC',
      'Fichiers complets de la boutique prêts à publier',
    ],
    deliverablesEn: [
      'Online store with organized product catalog',
      'Direct order button linked to your WhatsApp',
      'Responsive design for phone, tablet, and desktop',
      'Complete storefront files ready to publish',
    ],
    published: true,
  },
];

/**
 * IMPORTANT (Requirement 6):
 * Never invent fake clients or fake completed client work.
 * Every sample item below has `isDemo: true` and is explicitly displayed as a
 * "Démonstration" / "Demonstration" showcase until replaced by verified client projects in Admin.
 */
export const DEFAULT_PORTFOLIO_DEMO: PortfolioProject[] = [
  {
    id: 'demo-hospitality-platform',
    slug: 'demo-hospitality-platform',
    category: 'web',
    isDemo: true,
    titleFr: 'Modèle de Site Vitrine Hôtel & Restaurant',
    titleEn: 'Hotel & Restaurant Showcase Website Blueprint',
    summaryFr:
      'Exemple de site vitrine professionnel pour présenter vos chambres, menus, photos et recevoir les réservations directement sur WhatsApp.',
    summaryEn:
      'Demonstration showcase illustrating a professional website for hotels and restaurants with direct WhatsApp contact.',
    clientSectorFr: 'Hôtels & Restaurants (Démonstration)',
    clientSectorEn: 'Hotels & Restaurants (Demonstration)',
    imageUrl: GENERATED_MEDIA.portfolioEnterprise,
    demoUrl: '',
    techStack: ['Site Vitrine', 'Mobile & PC', 'Bouton WhatsApp', 'Mise sur Google'],
    published: true,
  },
  {
    id: 'demo-ecommerce-mobile-money',
    slug: 'demo-ecommerce-mobile-money',
    category: 'ecommerce',
    isDemo: true,
    titleFr: 'Modèle de Boutique Simple avec Catalogue & WhatsApp',
    titleEn: 'Simple Online Shop & WhatsApp Catalog Blueprint',
    summaryFr:
      'Exemple de boutique en ligne à 150$ permettant aux commerces de Kinshasa d’afficher leurs articles avec prix et bouton de commande directe sur WhatsApp.',
    summaryEn:
      'Reference online shop showing product catalog, prices, and direct WhatsApp ordering for retail businesses.',
    clientSectorFr: 'Commerces & Boutiques (Démonstration)',
    clientSectorEn: 'Retail & Shops (Demonstration)',
    imageUrl: GENERATED_MEDIA.serviceWebPlatforms,
    demoUrl: '',
    techStack: ['Catalogue Produits', 'Prix clairs', 'Commande WhatsApp', 'Mobile UX'],
    published: true,
  },
];

export const PAYMENT_PROVIDERS_CONFIG: {
  id: PaymentProvider;
  name: string;
  regionLabelFr: string;
  regionLabelEn: string;
  accountInfo: string;
  integrationStatusFr: string;
  integrationStatusEn: string;
  requiresServerApiFr: string;
  requiresServerApiEn: string;
}[] = [
  {
    id: 'mpesa',
    name: 'M-Pesa (Vodacom RDC)',
    regionLabelFr: 'RDC & Afrique de l’Est',
    regionLabelEn: 'DRC & East Africa',
    accountInfo: '0813903512 (+243 813 903 512)',
    integrationStatusFr: 'Architecture prête — en attente des clés API marchand Vodacom M-Pesa',
    integrationStatusEn: 'Architecture ready — awaiting Vodacom M-Pesa merchant API keys',
    requiresServerApiFr: 'Nécessite identifiant marchand, clé API et webhook serveur certifié.',
    requiresServerApiEn: 'Requires merchant ID, API credentials, and verified server webhook.',
  },
  {
    id: 'orange_money',
    name: 'Orange Money',
    regionLabelFr: 'RDC & Afrique Francophone',
    regionLabelEn: 'DRC & Francophone Africa',
    accountInfo: 'Intégration API Web Payment',
    integrationStatusFr: 'Architecture prête — en attente du compte marchand Orange Developer',
    integrationStatusEn: 'Architecture ready — awaiting Orange Developer merchant credentials',
    requiresServerApiFr: 'Nécessite OAuth2 client_id/secret Orange Money et URL de notification.',
    requiresServerApiEn: 'Requires Orange Money OAuth2 credentials and callback verification.',
  },
  {
    id: 'airtel_money',
    name: 'Airtel Money',
    regionLabelFr: 'RDC & Afrique Centrale',
    regionLabelEn: 'DRC & Central Africa',
    accountInfo: 'Intégration Merchant API',
    integrationStatusFr: 'Architecture prête — en attente des clés Airtel Africa Developer',
    integrationStatusEn: 'Architecture ready — awaiting Airtel Africa Developer credentials',
    requiresServerApiFr: 'Nécessite clés API Airtel Money et validation par callback serveur.',
    requiresServerApiEn: 'Requires Airtel Money API keys and server callback validation.',
  },
  {
    id: 'visa',
    name: 'Visa',
    regionLabelFr: 'International (USD / CDF)',
    regionLabelEn: 'International (USD / CDF)',
    accountInfo: 'Passerelle 3D Secure (Stripe / Paystack / Flutterwave)',
    integrationStatusFr: 'Architecture prête — en attente de clé secrète PSP compatible RDC/International',
    integrationStatusEn: 'Architecture ready — awaiting certified PSP secret key & webhook',
    requiresServerApiFr: 'Confirmation uniquement via signature webhook du prestataire.',
    requiresServerApiEn: 'Payment confirmed exclusively via signed PSP webhook.',
  },
  {
    id: 'mastercard',
    name: 'Mastercard',
    regionLabelFr: 'International (USD / CDF)',
    regionLabelEn: 'International (USD / CDF)',
    accountInfo: 'Passerelle 3D Secure (Stripe / Paystack / Flutterwave)',
    integrationStatusFr: 'Architecture prête — en attente de clé secrète PSP compatible RDC/International',
    integrationStatusEn: 'Architecture ready — awaiting certified PSP secret key & webhook',
    requiresServerApiFr: 'Confirmation uniquement via signature webhook du prestataire.',
    requiresServerApiEn: 'Payment confirmed exclusively via signed PSP webhook.',
  },
];
