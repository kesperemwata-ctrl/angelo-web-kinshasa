export type Language = 'fr' | 'en';

export type AdminRole = 'super_admin' | 'editor' | 'viewer';

export type ClientSegment =
  | 'enterprise'
  | 'sme'
  | 'hospitality'
  | 'retail'
  | 'startup'
  | 'individual'
  | 'institution';

export type PortfolioCategory =
  | 'web'
  | 'ecommerce'
  | 'software'
  | 'mobile'
  | 'saas'
  | 'ai';

export type QuoteStatus = 'new' | 'reviewing' | 'quoted' | 'accepted' | 'archived';

export type MessageStatus = 'unread' | 'read' | 'replied' | 'archived';

export type ClientStatus = 'lead' | 'active' | 'completed' | 'archived';

export type PaymentProvider =
  | 'mpesa'
  | 'orange_money'
  | 'airtel_money'
  | 'visa'
  | 'mastercard';

export type PaymentStatus =
  | 'pending_provider_config'
  | 'awaiting_confirmation'
  | 'confirmed'
  | 'failed'
  | 'cancelled';

export interface AdminUser {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  role: AdminRole;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ServiceItem {
  id: string;
  slug: string;
  order: number;
  iconName: string;
  imageUrl: string;
  titleFr: string;
  titleEn: string;
  shortDescFr: string;
  shortDescEn: string;
  fullDescFr: string;
  fullDescEn: string;
  benefitsFr: string[];
  benefitsEn: string[];
  deliverablesFr: string[];
  deliverablesEn: string[];
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  category: PortfolioCategory;
  isDemo: boolean;
  titleFr: string;
  titleEn: string;
  summaryFr: string;
  summaryEn: string;
  clientSectorFr: string;
  clientSectorEn: string;
  imageUrl: string;
  demoUrl: string;
  techStack: string[];
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface QuoteRequest {
  id: string;
  referenceCode: string;
  serviceSlug: string;
  serviceTitle: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  companyName: string;
  clientType: ClientSegment;
  budgetRange: string;
  timeline: string;
  description: string;
  preferredLanguage: Language;
  status: QuoteStatus;
  adminNotes: string;
  estimatedAmountUsd: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ContactMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  subject: string;
  message: string;
  preferredLanguage: Language;
  status: MessageStatus;
  adminReplyNote: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ClientRecord {
  id: string;
  name: string;
  company: string;
  segment: ClientSegment;
  email: string;
  phone: string;
  city: string;
  country: string;
  status: ClientStatus;
  notes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SiteContentBlock {
  id: string;
  key: string;
  section: string;
  fr: string;
  en: string;
  isPublic: boolean;
  updatedAt?: unknown;
}

export interface MediaAsset {
  id: string;
  titleFr: string;
  titleEn: string;
  url: string;
  category: 'hero' | 'service' | 'portfolio' | 'brand';
  altFr: string;
  altEn: string;
  isPublic: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PaymentIntentRecord {
  id: string;
  referenceCode: string;
  quoteId: string;
  provider: PaymentProvider;
  merchantAccount: string;
  amountUsd: number;
  currency: 'USD' | 'CDF';
  status: PaymentStatus;
  clientName: string;
  clientPhone: string;
  providerReference: string;
  note: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AnalyticsEventRecord {
  id: string;
  eventType: 'page_view' | 'service_view' | 'quote_submitted' | 'contact_submitted';
  pagePath: string;
  language: Language;
  createdAt?: unknown;
}

/**
 * Validation constants synchronized with firebase-blueprint.json & firestore.rules
 */
export const VALIDATION_LIMITS = {
  NAME_MIN: 2,
  NAME_MAX: 120,
  EMAIL_MIN: 5,
  EMAIL_MAX: 160,
  PHONE_MIN: 6,
  PHONE_MAX: 40,
  COMPANY_MAX: 140,
  SUBJECT_MIN: 2,
  SUBJECT_MAX: 180,
  DESCRIPTION_MIN: 10,
  DESCRIPTION_MAX: 3000,
  MESSAGE_MIN: 5,
  MESSAGE_MAX: 3000,
  TITLE_MIN: 2,
  TITLE_MAX: 140,
  SHORT_DESC_MIN: 5,
  SHORT_DESC_MAX: 400,
  FULL_DESC_MIN: 10,
  FULL_DESC_MAX: 2500,
  SUMMARY_MIN: 10,
  SUMMARY_MAX: 1000,
  URL_MAX: 500,
  NOTES_MAX: 2000,
  SLUG_REGEX: /^[a-z0-9-]+$/,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};
