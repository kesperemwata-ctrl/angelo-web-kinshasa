import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  DEFAULT_PORTFOLIO_DEMO,
  DEFAULT_SERVICES,
} from '../data/defaultData';
import {
  AdminRole,
  AdminUser,
  AnalyticsEventRecord,
  ClientRecord,
  ContactMessage,
  Language,
  MediaAsset,
  PaymentIntentRecord,
  PortfolioProject,
  QuoteRequest,
  ServiceItem,
  SiteContentBlock,
  VALIDATION_LIMITS,
} from '../types/models';
import { auth, db, handleFirestoreError, OperationType } from './firebase';

const BOOTSTRAP_ADMIN_EMAILS = [
  'kesperemwata@gmail.com',
  'angelowebkisui@gmail.com',
];

function makeId(prefix: string): string {
  const random = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${random}`;
}

export function generateReferenceCode(prefix = 'ANG'): string {
  const year = new Date().getFullYear();
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `${prefix}-${year}-${suffix}`;
}

// --- Public Catalog Reads (Explicitly bounded & filtered on published/isPublic == true) ---

const REMOVED_LEGACY_SERVICE_SLUGS = new Set([
  'creation-sites-web-pro',
  'creation-sites-ecommerce',
  'developpement-logiciels-sur-mesure',
  'developpement-applications-mobiles',
  'creation-plateformes-saas',
  'intelligence-artificielle-automatisation',
  'hebergement-maintenance-web',
  'conseil-transformation-numerique',
]);

const REMOVED_LEGACY_PORTFOLIO_SLUGS = new Set([
  'demo-enterprise-saas',
  'demo-automation-suite',
]);

export async function fetchPublishedServices(): Promise<ServiceItem[]> {
  const path = 'services';
  try {
    const q = query(
      collection(db, path),
      where('published', '==', true),
      limit(30),
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return DEFAULT_SERVICES;
    }
    const items = snap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ServiceItem, 'id'>),
      }))
      .filter((svc) => !REMOVED_LEGACY_SERVICE_SLUGS.has(svc.slug));
    if (items.length === 0) {
      return DEFAULT_SERVICES;
    }
    return items.sort((a, b) => a.order - b.order);
  } catch (error) {
    console.warn('Using bundled service catalog fallback:', error);
    return DEFAULT_SERVICES;
  }
}

export async function fetchPublishedPortfolio(): Promise<PortfolioProject[]> {
  const path = 'portfolio_projects';
  try {
    const q = query(
      collection(db, path),
      where('published', '==', true),
      limit(40),
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return DEFAULT_PORTFOLIO_DEMO;
    }
    const items = snap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<PortfolioProject, 'id'>),
      }))
      .filter((proj) => !REMOVED_LEGACY_PORTFOLIO_SLUGS.has(proj.slug));
    return items.length === 0 ? DEFAULT_PORTFOLIO_DEMO : items;
  } catch (error) {
    console.warn('Using bundled demo portfolio fallback:', error);
    return DEFAULT_PORTFOLIO_DEMO;
  }
}

export async function fetchPublicSiteContent(): Promise<SiteContentBlock[]> {
  const path = 'site_content';
  try {
    const q = query(
      collection(db, path),
      where('isPublic', '==', true),
      limit(60),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<SiteContentBlock, 'id'>),
    }));
  } catch {
    return [];
  }
}

export async function fetchPublicMediaAssets(): Promise<MediaAsset[]> {
  const path = 'media_assets';
  try {
    const q = query(
      collection(db, path),
      where('isPublic', '==', true),
      limit(50),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<MediaAsset, 'id'>),
    }));
  } catch {
    return [];
  }
}

// --- Public Submissions (Quotes, Contact Messages, Bounded Analytics) ---

export async function submitQuoteRequest(input: {
  referenceCode?: string;
  serviceSlug: string;
  serviceTitle: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  companyName: string;
  clientType: QuoteRequest['clientType'];
  budgetRange: string;
  timeline: string;
  description: string;
  preferredLanguage: Language;
}): Promise<{ id: string; referenceCode: string }> {
  const id = makeId('quote');
  const referenceCode = input.referenceCode || generateReferenceCode('ANG');
  const path = `quotes/${id}`;

  const payload = {
    referenceCode,
    serviceSlug: input.serviceSlug.trim().slice(0, 80),
    serviceTitle: input.serviceTitle.trim().slice(0, VALIDATION_LIMITS.TITLE_MAX),
    clientName: input.clientName.trim().slice(0, VALIDATION_LIMITS.NAME_MAX),
    clientEmail: input.clientEmail.trim().toLowerCase().slice(0, VALIDATION_LIMITS.EMAIL_MAX),
    clientPhone: input.clientPhone.trim().slice(0, VALIDATION_LIMITS.PHONE_MAX),
    companyName: input.companyName.trim().slice(0, VALIDATION_LIMITS.COMPANY_MAX),
    clientType: input.clientType,
    budgetRange: input.budgetRange.trim().slice(0, 80),
    timeline: input.timeline.trim().slice(0, 80),
    description: input.description.trim().slice(0, VALIDATION_LIMITS.DESCRIPTION_MAX),
    preferredLanguage: input.preferredLanguage,
    status: 'new' as const,
    adminNotes: '',
    estimatedAmountUsd: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'quotes', id), payload);
    void recordAnalyticsEvent('quote_submitted', `/quote/${input.serviceSlug}`, input.preferredLanguage);
    return { id, referenceCode };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function submitContactMessage(input: {
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  subject: string;
  message: string;
  preferredLanguage: Language;
}): Promise<string> {
  const id = makeId('msg');
  const path = `contact_messages/${id}`;

  const payload = {
    senderName: input.senderName.trim().slice(0, VALIDATION_LIMITS.NAME_MAX),
    senderEmail: input.senderEmail.trim().toLowerCase().slice(0, VALIDATION_LIMITS.EMAIL_MAX),
    senderPhone: input.senderPhone.trim().slice(0, VALIDATION_LIMITS.PHONE_MAX),
    subject: input.subject.trim().slice(0, VALIDATION_LIMITS.SUBJECT_MAX),
    message: input.message.trim().slice(0, VALIDATION_LIMITS.MESSAGE_MAX),
    preferredLanguage: input.preferredLanguage,
    status: 'unread' as const,
    adminReplyNote: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'contact_messages', id), payload);
    void recordAnalyticsEvent('contact_submitted', '/contact', input.preferredLanguage);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

const recordedSessionPaths = new Set<string>();

export async function recordAnalyticsEvent(
  eventType: AnalyticsEventRecord['eventType'],
  pagePath: string,
  language: Language,
): Promise<void> {
  const key = `${eventType}:${pagePath}`;
  if ((eventType === 'page_view' || eventType === 'service_view') && recordedSessionPaths.has(key)) {
    return;
  }
  recordedSessionPaths.add(key);

  const id = makeId('evt');
  try {
    await setDoc(doc(db, 'analytics_events', id), {
      eventType,
      pagePath: pagePath.slice(0, 120),
      language,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking telemetry
  }
}

// --- Admin Authorization Check ---

export async function resolveAdminRole(): Promise<AdminRole | null> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return null;

  if (user.email && BOOTSTRAP_ADMIN_EMAILS.includes(user.email.toLowerCase())) {
    return 'super_admin';
  }

  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    if (!snap.exists()) return null;
    const data = snap.data() as { role?: AdminRole };
    return data.role || null;
  } catch {
    return null;
  }
}

// --- Admin Seed Defaults (Explicit admin action only) ---

export async function seedDefaultCatalogInFirestore(): Promise<void> {
  for (const svc of DEFAULT_SERVICES) {
    const docRef = doc(db, 'services', svc.id);
    const existing = await getDoc(docRef);
    if (!existing.exists()) {
      await setDoc(docRef, {
        slug: svc.slug,
        order: svc.order,
        iconName: svc.iconName,
        imageUrl: svc.imageUrl,
        titleFr: svc.titleFr,
        titleEn: svc.titleEn,
        shortDescFr: svc.shortDescFr,
        shortDescEn: svc.shortDescEn,
        fullDescFr: svc.fullDescFr,
        fullDescEn: svc.fullDescEn,
        benefitsFr: svc.benefitsFr,
        benefitsEn: svc.benefitsEn,
        deliverablesFr: svc.deliverablesFr,
        deliverablesEn: svc.deliverablesEn,
        published: svc.published,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  }

  for (const proj of DEFAULT_PORTFOLIO_DEMO) {
    const docRef = doc(db, 'portfolio_projects', proj.id);
    const existing = await getDoc(docRef);
    if (!existing.exists()) {
      await setDoc(docRef, {
        slug: proj.slug,
        category: proj.category,
        isDemo: proj.isDemo,
        titleFr: proj.titleFr,
        titleEn: proj.titleEn,
        summaryFr: proj.summaryFr,
        summaryEn: proj.summaryEn,
        clientSectorFr: proj.clientSectorFr,
        clientSectorEn: proj.clientSectorEn,
        imageUrl: proj.imageUrl,
        demoUrl: proj.demoUrl,
        techStack: proj.techStack,
        published: proj.published,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  }
}

// --- Admin CRUD Operations ---

export async function adminFetchAllServices(): Promise<ServiceItem[]> {
  try {
    const q = query(collection(db, 'services'), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<ServiceItem, 'id'>) }))
      .sort((a, b) => a.order - b.order);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'services');
  }
}

export async function adminSaveService(
  service: Omit<ServiceItem, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const id = existingId || makeId('svc');
  try {
    if (existingId) {
      await updateDoc(doc(db, 'services', existingId), {
        ...service,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'services', id), {
        ...service,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, `services/${id}`);
  }
}

export async function adminDeleteService(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'services', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `services/${id}`);
  }
}

export async function adminFetchAllPortfolio(): Promise<PortfolioProject[]> {
  try {
    const q = query(collection(db, 'portfolio_projects'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PortfolioProject, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'portfolio_projects');
  }
}

export async function adminSavePortfolio(
  project: Omit<PortfolioProject, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const id = existingId || makeId('proj');
  try {
    if (existingId) {
      await updateDoc(doc(db, 'portfolio_projects', existingId), {
        ...project,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'portfolio_projects', id), {
        ...project,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      `portfolio_projects/${id}`,
    );
  }
}

export async function adminDeletePortfolio(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'portfolio_projects', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `portfolio_projects/${id}`);
  }
}

export async function adminFetchQuotes(): Promise<QuoteRequest[]> {
  try {
    const q = query(collection(db, 'quotes'), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<QuoteRequest, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'quotes');
  }
}

export async function adminUpdateQuote(
  id: string,
  patch: {
    status: QuoteRequest['status'];
    adminNotes: string;
    estimatedAmountUsd: number;
  },
): Promise<void> {
  try {
    const clampedAmount = Math.min(10000000, Math.max(0, Number(patch.estimatedAmountUsd) || 0));
    await updateDoc(doc(db, 'quotes', id), {
      status: patch.status,
      adminNotes: patch.adminNotes.slice(0, VALIDATION_LIMITS.NOTES_MAX),
      estimatedAmountUsd: clampedAmount,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `quotes/${id}`);
  }
}

export async function adminDeleteQuote(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'quotes', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `quotes/${id}`);
  }
}

export async function adminFetchMessages(): Promise<ContactMessage[]> {
  try {
    const q = query(collection(db, 'contact_messages'), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ContactMessage, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'contact_messages');
  }
}

export async function adminUpdateMessage(
  id: string,
  patch: { status: ContactMessage['status']; adminReplyNote: string },
): Promise<void> {
  try {
    await updateDoc(doc(db, 'contact_messages', id), {
      status: patch.status,
      adminReplyNote: patch.adminReplyNote.slice(0, VALIDATION_LIMITS.NOTES_MAX),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `contact_messages/${id}`);
  }
}

export async function adminFetchClients(): Promise<ClientRecord[]> {
  try {
    const q = query(collection(db, 'clients'), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ClientRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'clients');
  }
}

export async function adminSaveClient(
  client: Omit<ClientRecord, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const id = existingId || makeId('client');
  try {
    if (existingId) {
      await updateDoc(doc(db, 'clients', existingId), {
        ...client,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'clients', id), {
        ...client,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, `clients/${id}`);
  }
}

export async function adminDeleteClient(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'clients', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `clients/${id}`);
  }
}

export async function adminFetchSiteContent(): Promise<SiteContentBlock[]> {
  try {
    const q = query(collection(db, 'site_content'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SiteContentBlock, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'site_content');
  }
}

export async function adminSaveSiteContent(
  block: Omit<SiteContentBlock, 'id' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const id = existingId || block.key.replace(/[^a-zA-Z0-9_-]/g, '_');
  try {
    if (existingId) {
      await updateDoc(doc(db, 'site_content', existingId), {
        section: block.section,
        fr: block.fr,
        en: block.en,
        isPublic: block.isPublic,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'site_content', id), {
        ...block,
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, `site_content/${id}`);
  }
}

export async function adminFetchMediaAssets(): Promise<MediaAsset[]> {
  try {
    const q = query(collection(db, 'media_assets'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MediaAsset, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'media_assets');
  }
}

export async function adminSaveMediaAsset(
  asset: Omit<MediaAsset, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const id = existingId || makeId('media');
  try {
    if (existingId) {
      await updateDoc(doc(db, 'media_assets', existingId), {
        ...asset,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'media_assets', id), {
        ...asset,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, `media_assets/${id}`);
  }
}

export async function adminDeleteMediaAsset(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'media_assets', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `media_assets/${id}`);
  }
}

export async function adminFetchPaymentIntents(): Promise<PaymentIntentRecord[]> {
  try {
    const q = query(collection(db, 'payment_intents'), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PaymentIntentRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'payment_intents');
  }
}

export async function adminCreatePaymentIntent(
  input: Omit<PaymentIntentRecord, 'id' | 'referenceCode' | 'status' | 'createdAt' | 'updatedAt'> & {
    status: 'pending_provider_config' | 'awaiting_confirmation';
  },
): Promise<string> {
  const id = makeId('pay');
  const referenceCode = generateReferenceCode('PAY');
  try {
    await setDoc(doc(db, 'payment_intents', id), {
      ...input,
      referenceCode,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `payment_intents/${id}`);
  }
}

export async function adminUpdatePaymentIntent(
  id: string,
  patch: {
    status: PaymentIntentRecord['status'];
    providerReference: string;
    note: string;
  },
): Promise<void> {
  try {
    await updateDoc(doc(db, 'payment_intents', id), {
      status: patch.status,
      providerReference: patch.providerReference.slice(0, 120),
      note: patch.note.slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `payment_intents/${id}`);
  }
}

export async function adminFetchAnalytics(): Promise<AnalyticsEventRecord[]> {
  try {
    const q = query(collection(db, 'analytics_events'), orderBy('createdAt', 'desc'), limit(250));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AnalyticsEventRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'analytics_events');
  }
}

export async function adminFetchTeamMembers(): Promise<AdminUser[]> {
  try {
    const q = query(collection(db, 'admins'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AdminUser, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'admins');
  }
}

export async function adminSaveTeamMember(input: {
  uid: string;
  email: string;
  displayName: string;
  role: AdminRole;
  isNew: boolean;
}): Promise<void> {
  const cleanUid = input.uid.trim();
  try {
    if (input.isNew) {
      await setDoc(doc(db, 'admins', cleanUid), {
        uid: cleanUid,
        email: input.email.trim().toLowerCase(),
        displayName: input.displayName.trim(),
        role: input.role,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'admins', cleanUid), {
        email: input.email.trim().toLowerCase(),
        displayName: input.displayName.trim(),
        role: input.role,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, input.isNew ? OperationType.CREATE : OperationType.UPDATE, `admins/${cleanUid}`);
  }
}

export async function adminDeleteTeamMember(uid: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'admins', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `admins/${uid}`);
  }
}
