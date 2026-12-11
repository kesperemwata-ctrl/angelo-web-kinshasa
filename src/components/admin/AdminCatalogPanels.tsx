import React, { useState } from 'react';
import { Database, Plus, Trash2 } from 'lucide-react';
import { COMPANY_INFO, GENERATED_MEDIA, PAYMENT_PROVIDERS_CONFIG } from '../../data/defaultData';
import {
  adminCreatePaymentIntent,
  adminDeleteMediaAsset,
  adminDeletePortfolio,
  adminDeleteService,
  adminDeleteTeamMember,
  adminSaveMediaAsset,
  adminSavePortfolio,
  adminSaveService,
  adminSaveSiteContent,
  adminSaveTeamMember,
  adminUpdatePaymentIntent,
  seedDefaultCatalogInFirestore,
} from '../../lib/firestoreService';
import {
  AdminRole,
  AdminUser,
  Language,
  MediaAsset,
  PaymentIntentRecord,
  PaymentProvider,
  PortfolioCategory,
  PortfolioProject,
  ServiceItem,
  SiteContentBlock,
  VALIDATION_LIMITS,
} from '../../types/models';

interface CatalogPanelsProps {
  tab: 'services' | 'portfolio' | 'content' | 'media' | 'payments' | 'team';
  lang: Language;
  canEdit: boolean;
  isSuperAdmin: boolean;
  services: ServiceItem[];
  portfolio: PortfolioProject[];
  contentBlocks: SiteContentBlock[];
  mediaAssets: MediaAsset[];
  paymentIntents: PaymentIntentRecord[];
  teamMembers: AdminUser[];
  onReload: () => Promise<void>;
}

const SERVICE_ICONS = [
  'Globe',
  'ShoppingBag',
  'Cpu',
  'Smartphone',
  'Layers',
  'Workflow',
  'Server',
  'Compass',
];

export const AdminCatalogPanels: React.FC<CatalogPanelsProps> = ({
  tab,
  lang,
  canEdit,
  isSuperAdmin,
  services,
  portfolio,
  contentBlocks,
  mediaAssets,
  paymentIntents,
  teamMembers,
  onReload,
}) => {
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // --- Service Form State ---
  const [editingServiceId, setEditingServiceId] = useState<string | undefined>(undefined);
  const [svcSlug, setSvcSlug] = useState('');
  const [svcOrder, setSvcOrder] = useState(9);
  const [svcIconName, setSvcIconName] = useState('Layers');
  const [svcTitleFr, setSvcTitleFr] = useState('');
  const [svcTitleEn, setSvcTitleEn] = useState('');
  const [svcShortFr, setSvcShortFr] = useState('');
  const [svcShortEn, setSvcShortEn] = useState('');
  const [svcFullFr, setSvcFullFr] = useState('');
  const [svcFullEn, setSvcFullEn] = useState('');
  const [svcBenefitsFr, setSvcBenefitsFr] = useState('');
  const [svcBenefitsEn, setSvcBenefitsEn] = useState('');
  const [svcDeliverablesFr, setSvcDeliverablesFr] = useState('');
  const [svcDeliverablesEn, setSvcDeliverablesEn] = useState('');
  const [svcImage, setSvcImage] = useState(GENERATED_MEDIA.serviceWebPlatforms);
  const [svcPublished, setSvcPublished] = useState(true);

  // --- Portfolio Form State ---
  const [editingProjId, setEditingProjId] = useState<string | undefined>(undefined);
  const [projSlug, setProjSlug] = useState('');
  const [projCat, setProjCat] = useState<PortfolioCategory>('web');
  const [projIsDemo, setProjIsDemo] = useState(false);
  const [projTitleFr, setProjTitleFr] = useState('');
  const [projTitleEn, setProjTitleEn] = useState('');
  const [projSummaryFr, setProjSummaryFr] = useState('');
  const [projSummaryEn, setProjSummaryEn] = useState('');
  const [projSectorFr, setProjSectorFr] = useState('');
  const [projSectorEn, setProjSectorEn] = useState('');
  const [projImage, setProjImage] = useState(GENERATED_MEDIA.portfolioEnterprise);
  const [projDemoUrl, setProjDemoUrl] = useState('');
  const [projStack, setProjStack] = useState('React, TypeScript, Cloud Firestore');
  const [projPublished, setProjPublished] = useState(true);

  // --- Content Form State ---
  const [editingContentId, setEditingContentId] = useState<string | undefined>(undefined);
  const [cntKey, setCntKey] = useState('hero.headline');
  const [cntSection, setCntSection] = useState('hero');
  const [cntFr, setCntFr] = useState('');
  const [cntEn, setCntEn] = useState('');

  // --- Media Form State ---
  const [mediaTitleFr, setMediaTitleFr] = useState('');
  const [mediaTitleEn, setMediaTitleEn] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaCat, setMediaCat] = useState<MediaAsset['category']>('portfolio');

  // --- Payment Intent Form State ---
  const [payProvider, setPayProvider] = useState<PaymentProvider>('mpesa');
  const [payAmount, setPayAmount] = useState('500');
  const [payClientName, setPayClientName] = useState('');
  const [payClientPhone, setPayClientPhone] = useState('');
  const [payQuoteId, setPayQuoteId] = useState('');
  const [payNote, setPayNote] = useState('');
  const [providerRefDrafts, setProviderRefDrafts] = useState<Record<string, string>>({});

  // --- Team Form State ---
  const [teamUid, setTeamUid] = useState('');
  const [teamEmail, setTeamEmail] = useState('');
  const [teamName, setTeamName] = useState('');
  const [teamRole, setTeamRole] = useState<AdminRole>('editor');

  const notify = (msg: string) => {
    setErrorMsg('');
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(''), 3500);
  };

  const fail = (msg: string) => {
    setStatusMsg('');
    setErrorMsg(msg);
  };

  const parseLines = (raw: string, fallback: string[]) => {
    const items = raw
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 8);
    return items.length > 0 ? items : fallback;
  };

  const resetServiceForm = () => {
    setEditingServiceId(undefined);
    setSvcSlug('');
    setSvcOrder(services.length + 1);
    setSvcIconName('Layers');
    setSvcTitleFr('');
    setSvcTitleEn('');
    setSvcShortFr('');
    setSvcShortEn('');
    setSvcFullFr('');
    setSvcFullEn('');
    setSvcBenefitsFr('');
    setSvcBenefitsEn('');
    setSvcDeliverablesFr('');
    setSvcDeliverablesEn('');
    setSvcImage(GENERATED_MEDIA.serviceWebPlatforms);
    setSvcPublished(true);
  };

  const renderFeedback = () => (
    <>
      {errorMsg && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg" role="alert">
          {errorMsg}
        </div>
      )}
      {statusMsg && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-lg">
          {statusMsg}
        </div>
      )}
    </>
  );

  if (tab === 'services') {
    const handleSaveService = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!canEdit) return;
      setErrorMsg('');

      const cleanSlug = svcSlug
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-+|-+$/g, '');

      if (
        !VALIDATION_LIMITS.SLUG_REGEX.test(cleanSlug) ||
        cleanSlug.length < 2 ||
        svcTitleFr.trim().length < 2 ||
        svcTitleEn.trim().length < 2 ||
        svcShortFr.trim().length < 5 ||
        svcShortEn.trim().length < 5
      ) {
        fail(
          lang === 'fr'
            ? 'Vérifiez le slug (ex: mon-service), les titres (min 2 car.) et résumés (min 5 car.).'
            : 'Check slug (e.g. my-service), titles (min 2 chars), and summaries (min 5 chars).',
        );
        return;
      }

      try {
        if (!editingServiceId && services.length === 0) {
          await seedDefaultCatalogInFirestore();
        }
        const fullFr =
          svcFullFr.trim().length >= 10
            ? svcFullFr.trim()
            : `${svcShortFr.trim()} — ANGELO WEB`;
        const fullEn =
          svcFullEn.trim().length >= 10
            ? svcFullEn.trim()
            : `${svcShortEn.trim()} — ANGELO WEB`;

        await adminSaveService(
          {
            slug: cleanSlug.slice(0, 80),
            order: Math.min(100, Math.max(0, Number(svcOrder) || 1)),
            iconName: svcIconName || 'Layers',
            imageUrl: svcImage.trim() || GENERATED_MEDIA.serviceWebPlatforms,
            titleFr: svcTitleFr.trim().slice(0, VALIDATION_LIMITS.TITLE_MAX),
            titleEn: svcTitleEn.trim().slice(0, VALIDATION_LIMITS.TITLE_MAX),
            shortDescFr: svcShortFr.trim().slice(0, VALIDATION_LIMITS.SHORT_DESC_MAX),
            shortDescEn: svcShortEn.trim().slice(0, VALIDATION_LIMITS.SHORT_DESC_MAX),
            fullDescFr: fullFr.slice(0, VALIDATION_LIMITS.FULL_DESC_MAX),
            fullDescEn: fullEn.slice(0, VALIDATION_LIMITS.FULL_DESC_MAX),
            benefitsFr: parseLines(svcBenefitsFr, ['Architecture sécurisée', 'Support évolutif']),
            benefitsEn: parseLines(svcBenefitsEn, ['Hardened architecture', 'Scalable support']),
            deliverablesFr: parseLines(svcDeliverablesFr, ['Spécifications', 'Déploiement']),
            deliverablesEn: parseLines(svcDeliverablesEn, ['Specifications', 'Deployment']),
            published: svcPublished,
          },
          editingServiceId,
        );
        resetServiceForm();
        await onReload();
        notify(lang === 'fr' ? 'Service enregistré.' : 'Service saved.');
      } catch {
        fail(
          lang === 'fr'
            ? 'Erreur lors de l’enregistrement du service. Vérifiez les champs saisis.'
            : 'Failed to save service. Please check your input values.',
        );
      }
    };

    return (
      <div className="space-y-6">
        {renderFeedback()}

        {services.length === 0 && canEdit && (
          <div className="p-5 bg-slate-100 border border-slate-300 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-700">
              {lang === 'fr'
                ? 'Le catalogue Firestore est encore vide (les 8 services par défaut sont affichés sur le site). Importez-les pour les modifier individuellement.'
                : 'The Firestore services collection is currently empty (default 8 services are displayed). Import them to edit individually.'}
            </p>
            <button
              type="button"
              onClick={async () => {
                try {
                  await seedDefaultCatalogInFirestore();
                  await onReload();
                  notify(lang === 'fr' ? 'Catalogue initial importé.' : 'Initial catalog imported.');
                } catch {
                  fail(lang === 'fr' ? 'Échec de l’import.' : 'Import failed.');
                }
              }}
              className="px-4 py-2 bg-slate-950 text-white text-xs font-medium rounded-lg inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Database className="w-3.5 h-3.5" />
              <span>{lang === 'fr' ? 'Importer le catalogue initial' : 'Import Initial Catalog'}</span>
            </button>
          </div>
        )}

        {canEdit && (
          <form onSubmit={handleSaveService} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="font-display text-base font-semibold text-slate-950 flex items-center gap-2">
              <Plus className="w-4 h-4 text-electric-600" />
              <span>
                {editingServiceId
                  ? lang === 'fr'
                    ? 'Modifier le service'
                    : 'Edit service'
                  : lang === 'fr'
                    ? 'Ajouter un service'
                    : 'Add service'}
              </span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <input
                type="text"
                required
                placeholder="slug-service"
                value={svcSlug}
                onChange={(e) => setSvcSlug(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="number"
                min={1}
                max={99}
                value={svcOrder}
                onChange={(e) => setSvcOrder(Number(e.target.value))}
                placeholder="Order"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <select
                value={svcIconName}
                onChange={(e) => setSvcIconName(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              >
                {SERVICE_ICONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
              <label className="flex items-center gap-2 text-sm text-slate-700 px-3 py-2 border border-slate-200 rounded-lg">
                <input
                  type="checkbox"
                  checked={svcPublished}
                  onChange={(e) => setSvcPublished(e.target.checked)}
                />
                <span>{lang === 'fr' ? 'Publié sur le site' : 'Published'}</span>
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Titre (FR)"
                value={svcTitleFr}
                onChange={(e) => setSvcTitleFr(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="Title (EN)"
                value={svcTitleEn}
                onChange={(e) => setSvcTitleEn(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="Résumé court (FR)"
                value={svcShortFr}
                onChange={(e) => setSvcShortFr(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="Short summary (EN)"
                value={svcShortEn}
                onChange={(e) => setSvcShortEn(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={2}
                placeholder="Description complète (FR)"
                value={svcFullFr}
                onChange={(e) => setSvcFullFr(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={2}
                placeholder="Full description (EN)"
                value={svcFullEn}
                onChange={(e) => setSvcFullEn(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={2}
                placeholder={lang === 'fr' ? 'Avantages FR (1 par ligne)' : 'Benefits FR (1 per line)'}
                value={svcBenefitsFr}
                onChange={(e) => setSvcBenefitsFr(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={2}
                placeholder={lang === 'fr' ? 'Avantages EN (1 par ligne)' : 'Benefits EN (1 per line)'}
                value={svcBenefitsEn}
                onChange={(e) => setSvcBenefitsEn(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={2}
                placeholder={lang === 'fr' ? 'Livrables FR (1 par ligne)' : 'Deliverables FR (1 per line)'}
                value={svcDeliverablesFr}
                onChange={(e) => setSvcDeliverablesFr(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={2}
                placeholder={lang === 'fr' ? 'Livrables EN (1 par ligne)' : 'Deliverables EN (1 per line)'}
                value={svcDeliverablesEn}
                onChange={(e) => setSvcDeliverablesEn(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                placeholder="URL Image"
                value={svcImage}
                onChange={(e) => setSvcImage(e.target.value)}
                className="flex-1 min-w-[200px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-electric-600 hover:bg-electric-500 text-white text-sm font-medium rounded-lg"
              >
                {lang === 'fr' ? 'Enregistrer' : 'Save'}
              </button>
              {editingServiceId && (
                <button
                  type="button"
                  onClick={resetServiceForm}
                  className="px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  {lang === 'fr' ? 'Annuler' : 'Cancel'}
                </button>
              )}
            </div>
          </form>
        )}

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
              <tr>
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">{lang === 'fr' ? 'Service' : 'Service'}</th>
                <th className="py-3 px-4">Slug</th>
                <th className="py-3 px-4">{lang === 'fr' ? 'Statut' : 'Status'}</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {services.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono tabular-nums">{s.order}</td>
                  <td className="py-3 px-4 font-medium text-slate-900">
                    {lang === 'fr' ? s.titleFr : s.titleEn}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-500">{s.slug}</td>
                  <td className="py-3 px-4 text-xs">
                    {s.published
                      ? lang === 'fr'
                        ? 'Publié'
                        : 'Published'
                      : lang === 'fr'
                        ? 'Brouillon'
                        : 'Draft'}
                  </td>
                  <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                    {canEdit && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingServiceId(s.id);
                          setSvcSlug(s.slug);
                          setSvcOrder(s.order);
                          setSvcIconName(s.iconName || 'Layers');
                          setSvcTitleFr(s.titleFr);
                          setSvcTitleEn(s.titleEn);
                          setSvcShortFr(s.shortDescFr);
                          setSvcShortEn(s.shortDescEn);
                          setSvcFullFr(s.fullDescFr);
                          setSvcFullEn(s.fullDescEn);
                          setSvcBenefitsFr((s.benefitsFr || []).join('\n'));
                          setSvcBenefitsEn((s.benefitsEn || []).join('\n'));
                          setSvcDeliverablesFr((s.deliverablesFr || []).join('\n'));
                          setSvcDeliverablesEn((s.deliverablesEn || []).join('\n'));
                          setSvcImage(s.imageUrl);
                          setSvcPublished(s.published);
                        }}
                        className="text-xs font-medium text-electric-600 hover:underline"
                      >
                        {lang === 'fr' ? 'Modifier' : 'Edit'}
                      </button>
                    )}
                    {isSuperAdmin && (
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await adminDeleteService(s.id);
                            await onReload();
                          } catch {
                            fail(lang === 'fr' ? 'Suppression impossible.' : 'Unable to delete service.');
                          }
                        }}
                        className="text-xs text-red-600 hover:underline"
                      >
                        {lang === 'fr' ? 'Supprimer' : 'Delete'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (tab === 'portfolio') {
    const handleSaveProj = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!canEdit) return;
      setErrorMsg('');

      const cleanSlug = projSlug
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-+|-+$/g, '');

      if (
        !VALIDATION_LIMITS.SLUG_REGEX.test(cleanSlug) ||
        cleanSlug.length < 2 ||
        projTitleFr.trim().length < 2 ||
        projTitleEn.trim().length < 2 ||
        projSummaryFr.trim().length < 10 ||
        projSummaryEn.trim().length < 10 ||
        projSectorFr.trim().length < 2 ||
        projSectorEn.trim().length < 2
      ) {
        fail(
          lang === 'fr'
            ? 'Vérifiez le slug, les titres, les secteurs et saisissez des descriptions d’au moins 10 caractères.'
            : 'Check slug, titles, sectors, and provide summaries of at least 10 characters.',
        );
        return;
      }

      try {
        if (!editingProjId && portfolio.length === 0) {
          await seedDefaultCatalogInFirestore();
        }
        await adminSavePortfolio(
          {
            slug: cleanSlug.slice(0, 80),
            category: projCat,
            isDemo: projIsDemo,
            titleFr: projTitleFr.trim().slice(0, VALIDATION_LIMITS.TITLE_MAX),
            titleEn: projTitleEn.trim().slice(0, VALIDATION_LIMITS.TITLE_MAX),
            summaryFr: projSummaryFr.trim().slice(0, VALIDATION_LIMITS.SUMMARY_MAX),
            summaryEn: projSummaryEn.trim().slice(0, VALIDATION_LIMITS.SUMMARY_MAX),
            clientSectorFr: projSectorFr.trim().slice(0, 120),
            clientSectorEn: projSectorEn.trim().slice(0, 120),
            imageUrl: projImage.trim() || GENERATED_MEDIA.portfolioEnterprise,
            demoUrl: projDemoUrl.trim().slice(0, VALIDATION_LIMITS.URL_MAX),
            techStack: projStack
              .split(',')
              .map((t) => t.trim())
              .filter(Boolean)
              .slice(0, 10),
            published: projPublished,
          },
          editingProjId,
        );
        setEditingProjId(undefined);
        setProjSlug('');
        setProjTitleFr('');
        setProjTitleEn('');
        setProjSummaryFr('');
        setProjSummaryEn('');
        setProjSectorFr('');
        setProjSectorEn('');
        setProjDemoUrl('');
        await onReload();
        notify(lang === 'fr' ? 'Projet portfolio enregistré.' : 'Portfolio project saved.');
      } catch {
        fail(
          lang === 'fr'
            ? 'Erreur lors de l’enregistrement du projet.'
            : 'Failed to save portfolio project.',
        );
      }
    };

    return (
      <div className="space-y-6">
        {renderFeedback()}

        {portfolio.length === 0 && canEdit && (
          <div className="p-5 bg-slate-100 border border-slate-300 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-700">
              {lang === 'fr'
                ? 'Le portfolio Firestore est vide (les démonstrations intégrées sont affichées). Importez-les pour les remplacer ou les modifier.'
                : 'The Firestore portfolio is empty (built-in demonstrations are displayed). Import them to edit or replace.'}
            </p>
            <button
              type="button"
              onClick={async () => {
                try {
                  await seedDefaultCatalogInFirestore();
                  await onReload();
                  notify(lang === 'fr' ? 'Démonstrations importées.' : 'Demonstrations imported.');
                } catch {
                  fail(lang === 'fr' ? 'Échec de l’import.' : 'Import failed.');
                }
              }}
              className="px-4 py-2 bg-slate-950 text-white text-xs font-medium rounded-lg inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Database className="w-3.5 h-3.5" />
              <span>{lang === 'fr' ? 'Importer les modèles' : 'Import Showcases'}</span>
            </button>
          </div>
        )}

        {canEdit && (
          <form onSubmit={handleSaveProj} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="font-display text-base font-semibold text-slate-950">
              {editingProjId
                ? lang === 'fr'
                  ? 'Modifier le projet'
                  : 'Edit portfolio project'
                : lang === 'fr'
                  ? 'Ajouter une réalisation ou démonstration'
                  : 'Add realization or demonstration'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <input
                type="text"
                required
                placeholder="slug-projet"
                value={projSlug}
                onChange={(e) => setProjSlug(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <select
                value={projCat}
                onChange={(e) => setProjCat(e.target.value as PortfolioCategory)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              >
                <option value="web">Web</option>
                <option value="ecommerce">E-Commerce</option>
                <option value="software">Software</option>
                <option value="mobile">Mobile</option>
                <option value="saas">SaaS</option>
                <option value="ai">AI & Automation</option>
              </select>
              <label className="flex items-center gap-2 text-sm px-3 py-2 border border-slate-200 rounded-lg">
                <input
                  type="checkbox"
                  checked={projIsDemo}
                  onChange={(e) => setProjIsDemo(e.target.checked)}
                />
                <span>{lang === 'fr' ? 'Modèle Démo' : 'Demo Showcase'}</span>
              </label>
              <label className="flex items-center gap-2 text-sm px-3 py-2 border border-slate-200 rounded-lg">
                <input
                  type="checkbox"
                  checked={projPublished}
                  onChange={(e) => setProjPublished(e.target.checked)}
                />
                <span>{lang === 'fr' ? 'Publié' : 'Published'}</span>
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Titre (FR)"
                value={projTitleFr}
                onChange={(e) => setProjTitleFr(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="Title (EN)"
                value={projTitleEn}
                onChange={(e) => setProjTitleEn(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="Secteur client (FR)"
                value={projSectorFr}
                onChange={(e) => setProjSectorFr(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="Client sector (EN)"
                value={projSectorEn}
                onChange={(e) => setProjSectorEn(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={2}
                required
                placeholder="Description (FR, min 10 car.)"
                value={projSummaryFr}
                onChange={(e) => setProjSummaryFr(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={2}
                required
                placeholder="Summary (EN, min 10 chars)"
                value={projSummaryEn}
                onChange={(e) => setProjSummaryEn(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                placeholder="URL Image"
                value={projImage}
                onChange={(e) => setProjImage(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                placeholder="Lien démo (https://...)"
                value={projDemoUrl}
                onChange={(e) => setProjDemoUrl(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                placeholder="Technologies (séparées par virgule)"
                value={projStack}
                onChange={(e) => setProjStack(e.target.value)}
                className="flex-1 min-w-[200px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-electric-600 hover:bg-electric-500 text-white text-sm font-medium rounded-lg"
              >
                {lang === 'fr' ? 'Enregistrer' : 'Save'}
              </button>
              {editingProjId && (
                <button
                  type="button"
                  onClick={() => setEditingProjId(undefined)}
                  className="px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  {lang === 'fr' ? 'Annuler' : 'Cancel'}
                </button>
              )}
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {portfolio.map((p) => (
            <div key={p.id} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="text-xs text-slate-500 flex items-center gap-2">
                  <span className="font-semibold text-electric-600">
                    {p.isDemo ? 'Démo' : 'Projet réel'}
                  </span>
                  <span>·</span>
                  <span>{p.category}</span>
                  <span>·</span>
                  <span>{p.published ? 'Publié' : 'Masqué'}</span>
                </div>
                <h4 className="font-display font-semibold text-slate-950 mt-1">
                  {lang === 'fr' ? p.titleFr : p.titleEn}
                </h4>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                  {lang === 'fr' ? p.summaryFr : p.summaryEn}
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                <span className="font-mono text-slate-500 truncate">{p.techStack.join(', ')}</span>
                {canEdit && (
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProjId(p.id);
                        setProjSlug(p.slug);
                        setProjCat(p.category);
                        setProjIsDemo(p.isDemo);
                        setProjTitleFr(p.titleFr);
                        setProjTitleEn(p.titleEn);
                        setProjSummaryFr(p.summaryFr);
                        setProjSummaryEn(p.summaryEn);
                        setProjSectorFr(p.clientSectorFr);
                        setProjSectorEn(p.clientSectorEn);
                        setProjImage(p.imageUrl);
                        setProjDemoUrl(p.demoUrl);
                        setProjStack(p.techStack.join(', '));
                        setProjPublished(p.published);
                      }}
                      className="text-electric-600 font-medium hover:underline"
                    >
                      {lang === 'fr' ? 'Modifier' : 'Edit'}
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await adminDeletePortfolio(p.id);
                          await onReload();
                        } catch {
                          fail(lang === 'fr' ? 'Suppression impossible.' : 'Delete failed.');
                        }
                      }}
                      className="text-red-600 hover:underline"
                    >
                      {lang === 'fr' ? 'Supprimer' : 'Delete'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'content') {
    const handleSaveContent = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!canEdit) return;
      setErrorMsg('');
      const cleanKey = cntKey.trim();
      const matchedExisting = contentBlocks.find((b) => b.key === cleanKey);
      const targetId = editingContentId || matchedExisting?.id;
      try {
        await adminSaveSiteContent(
          {
            key: cleanKey,
            section: cntSection.trim() || 'general',
            fr: cntFr.trim(),
            en: cntEn.trim(),
            isPublic: true,
          },
          targetId,
        );
        setEditingContentId(undefined);
        setCntFr('');
        setCntEn('');
        await onReload();
        notify(lang === 'fr' ? 'Contenu bilingue mis à jour.' : 'Bilingual content updated.');
      } catch {
        fail(
          lang === 'fr'
            ? 'Erreur lors de la mise à jour du bloc bilingue.'
            : 'Failed to update bilingual block.',
        );
      }
    };

    return (
      <div className="space-y-6">
        {renderFeedback()}
        {canEdit && (
          <form onSubmit={handleSaveContent} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="font-display text-base font-semibold text-slate-950">
              {lang === 'fr'
                ? 'Éditeur de contenus bilingues (FR / EN)'
                : 'Bilingual CMS Content Editor (FR / EN)'}
            </h3>
            <p className="text-xs text-slate-600">
              {lang === 'fr'
                ? 'Clés prises en charge en direct sur l’accueil : hero.headline, hero.subheadline.'
                : 'Live homepage keys supported: hero.headline, hero.subheadline.'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                required
                disabled={Boolean(editingContentId)}
                value={cntKey}
                onChange={(e) => setCntKey(e.target.value)}
                placeholder="hero.headline"
                className="px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                value={cntSection}
                onChange={(e) => setCntSection(e.target.value)}
                placeholder="hero"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={3}
                required
                value={cntFr}
                onChange={(e) => setCntFr(e.target.value)}
                placeholder="Texte Français"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={3}
                required
                value={cntEn}
                onChange={(e) => setCntEn(e.target.value)}
                placeholder="English Text"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="px-4 py-2 bg-electric-600 hover:bg-electric-500 text-white text-sm font-medium rounded-lg"
              >
                {lang === 'fr' ? 'Enregistrer le bloc' : 'Save Block'}
              </button>
              {editingContentId && (
                <button
                  type="button"
                  onClick={() => setEditingContentId(undefined)}
                  className="px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  {lang === 'fr' ? 'Annuler' : 'Cancel'}
                </button>
              )}
            </div>
          </form>
        )}

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
          {contentBlocks.length === 0 ? (
            <div className="p-6 text-sm text-slate-500">
              {lang === 'fr'
                ? 'Aucun bloc surchargé dans Firestore (les textes par défaut sont actifs).'
                : 'No custom CMS overrides saved yet (default copy is active).'}
            </div>
          ) : (
            contentBlocks.map((b) => (
              <div key={b.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-mono text-xs font-semibold text-electric-600">{b.key}</div>
                  <div className="text-sm text-slate-900">FR: {b.fr}</div>
                  <div className="text-sm text-slate-600">EN: {b.en}</div>
                </div>
                {canEdit && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingContentId(b.id);
                      setCntKey(b.key);
                      setCntSection(b.section);
                      setCntFr(b.fr);
                      setCntEn(b.en);
                    }}
                    className="text-xs font-medium text-electric-600 hover:underline shrink-0"
                  >
                    {lang === 'fr' ? 'Modifier' : 'Edit'}
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  if (tab === 'media') {
    const handleSaveMedia = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!canEdit) return;
      setErrorMsg('');
      if (mediaTitleFr.trim().length < 2 || mediaTitleEn.trim().length < 2 || mediaUrl.trim().length < 5) {
        fail(lang === 'fr' ? 'Veuillez renseigner les titres et une URL valide.' : 'Provide valid titles and URL.');
        return;
      }
      try {
        await adminSaveMediaAsset({
          titleFr: mediaTitleFr.trim(),
          titleEn: mediaTitleEn.trim(),
          url: mediaUrl.trim(),
          category: mediaCat,
          altFr: mediaTitleFr.trim(),
          altEn: mediaTitleEn.trim(),
          isPublic: true,
        });
        setMediaTitleFr('');
        setMediaTitleEn('');
        setMediaUrl('');
        await onReload();
        notify(lang === 'fr' ? 'Ressource image ajoutée.' : 'Media asset added.');
      } catch {
        fail(lang === 'fr' ? 'Erreur lors de l’ajout du média.' : 'Failed to save media asset.');
      }
    };

    const builtInImages = Object.entries(GENERATED_MEDIA);

    return (
      <div className="space-y-6">
        {renderFeedback()}
        {canEdit && (
          <form onSubmit={handleSaveMedia} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="font-display text-base font-semibold text-slate-950">
              {lang === 'fr' ? 'Ajouter une image / ressource média' : 'Register Media Asset'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <input
                type="text"
                required
                placeholder="Nom (FR)"
                value={mediaTitleFr}
                onChange={(e) => setMediaTitleFr(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="Name (EN)"
                value={mediaTitleEn}
                onChange={(e) => setMediaTitleEn(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <select
                value={mediaCat}
                onChange={(e) => setMediaCat(e.target.value as MediaAsset['category'])}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              >
                <option value="hero">Hero</option>
                <option value="service">Service</option>
                <option value="portfolio">Portfolio</option>
                <option value="brand">Brand</option>
              </select>
              <input
                type="text"
                required
                placeholder="URL (/src/assets/... ou https://...)"
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-electric-600 hover:bg-electric-500 text-white text-sm font-medium rounded-lg"
            >
              {lang === 'fr' ? 'Enregistrer l’image' : 'Save Media'}
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {builtInImages.map(([label, url]) => (
            <div key={label} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <img src={url} alt={label} className="w-full h-36 object-cover" />
              <div className="p-3 text-xs font-mono text-slate-600 truncate" title={url}>
                {label}: {url}
              </div>
            </div>
          ))}
          {mediaAssets.map((m) => (
            <div key={m.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between">
              <img src={m.url} alt={m.titleFr} className="w-full h-36 object-cover" />
              <div className="p-3 flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-slate-900 truncate">
                  {lang === 'fr' ? m.titleFr : m.titleEn}
                </span>
                {canEdit && (
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await adminDeleteMediaAsset(m.id);
                        await onReload();
                      } catch {
                        fail(lang === 'fr' ? 'Suppression impossible.' : 'Delete failed.');
                      }
                    }}
                    className="text-red-600 hover:underline shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'payments') {
    const handleCreatePayment = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!canEdit) return;
      setErrorMsg('');
      const amt = Number(payAmount);
      if (payClientName.trim().length < 2 || !Number.isFinite(amt) || amt <= 0) {
        fail(lang === 'fr' ? 'Saisissez un client et un montant valide (> 0).' : 'Enter a valid client and amount (> 0).');
        return;
      }
      try {
        await adminCreatePaymentIntent({
          quoteId: payQuoteId.trim(),
          provider: payProvider,
          merchantAccount:
            payProvider === 'mpesa' ? COMPANY_INFO.mpesaNumber : 'PROVIDER_API_PENDING',
          amountUsd: amt,
          currency: 'USD',
          status: 'pending_provider_config',
          clientName: payClientName.trim(),
          clientPhone: payClientPhone.trim(),
          providerReference: '',
          note: payNote.trim(),
        });
        setPayClientName('');
        setPayClientPhone('');
        setPayQuoteId('');
        setPayNote('');
        await onReload();
        notify(
          lang === 'fr'
            ? 'Demande de transaction créée (en attente de confirmation prestataire).'
            : 'Payment intent recorded (awaiting provider confirmation).',
        );
      } catch {
        fail(lang === 'fr' ? 'Erreur lors de la création de l’intention.' : 'Failed to record payment intent.');
      }
    };

    return (
      <div className="space-y-6">
        {renderFeedback()}

        <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700">
          {lang === 'fr'
            ? `Architecture modulaire M-Pesa (${COMPANY_INFO.mpesaNumber}), Orange Money, Airtel Money, Visa & Mastercard. Aucune transaction n’est marquée confirmée sans référence validée du prestataire.`
            : `Modular architecture for M-Pesa (${COMPANY_INFO.mpesaNumber}), Orange Money, Airtel Money, Visa & Mastercard. No transaction is marked confirmed without a verified provider reference.`}
        </div>

        {canEdit && (
          <form onSubmit={handleCreatePayment} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="font-display text-base font-semibold text-slate-950">
              {lang === 'fr' ? 'Préparer une intention de paiement' : 'Create Payment Intent'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <select
                value={payProvider}
                onChange={(e) => setPayProvider(e.target.value as PaymentProvider)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              >
                {PAYMENT_PROVIDERS_CONFIG.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={1}
                required
                placeholder="Montant USD"
                value={payAmount}
                onChange={(e) => setPayAmount(e.target.value)}
                className="px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder={lang === 'fr' ? 'Nom client' : 'Client name'}
                value={payClientName}
                onChange={(e) => setPayClientName(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                placeholder={lang === 'fr' ? 'Téléphone (+243...)' : 'Phone (+243...)'}
                value={payClientPhone}
                onChange={(e) => setPayClientPhone(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder={lang === 'fr' ? 'Réf devis liée (optionnel)' : 'Linked Quote ID (optional)'}
                value={payQuoteId}
                onChange={(e) => setPayQuoteId(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                placeholder={lang === 'fr' ? 'Note interne' : 'Internal note'}
                value={payNote}
                onChange={(e) => setPayNote(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-electric-600 hover:bg-electric-500 text-white text-sm font-medium rounded-lg"
            >
              {lang === 'fr' ? 'Enregistrer l’intention' : 'Record Intent'}
            </button>
          </form>
        )}

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
              <tr>
                <th className="py-3 px-4">Ref</th>
                <th className="py-3 px-4">{lang === 'fr' ? 'Client' : 'Client'}</th>
                <th className="py-3 px-4">{lang === 'fr' ? 'Canal' : 'Provider'}</th>
                <th className="py-3 px-4 text-right">USD</th>
                <th className="py-3 px-4">{lang === 'fr' ? 'Statut' : 'Status'}</th>
                <th className="py-3 px-4">{lang === 'fr' ? 'Réf. prestataire' : 'Provider Ref'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paymentIntents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 px-4 text-center text-slate-500">
                    {lang === 'fr' ? 'Aucune intention de paiement enregistrée.' : 'No payment intents recorded.'}
                  </td>
                </tr>
              ) : (
                paymentIntents.map((pi) => {
                  const refDraft = providerRefDrafts[pi.id] ?? pi.providerReference ?? '';
                  return (
                    <tr key={pi.id}>
                      <td className="py-3 px-4 font-mono text-xs whitespace-nowrap">{pi.referenceCode}</td>
                      <td className="py-3 px-4">{pi.clientName}</td>
                      <td className="py-3 px-4 uppercase text-xs font-mono whitespace-nowrap">{pi.provider}</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums">${pi.amountUsd}</td>
                      <td className="py-3 px-4 text-xs">
                        {canEdit && pi.status !== 'confirmed' ? (
                          <select
                            value={pi.status}
                            onChange={async (e) => {
                              try {
                                await adminUpdatePaymentIntent(pi.id, {
                                  status: e.target.value as PaymentIntentRecord['status'],
                                  providerReference: refDraft,
                                  note: pi.note,
                                });
                                await onReload();
                              } catch {
                                fail(lang === 'fr' ? 'Mise à jour refusée.' : 'Update rejected.');
                              }
                            }}
                            className="px-2 py-1 text-xs border border-slate-300 rounded"
                          >
                            <option value="pending_provider_config">pending_provider_config</option>
                            <option value="awaiting_confirmation">awaiting_confirmation</option>
                            <option value="cancelled">cancelled</option>
                            <option value="failed">failed</option>
                          </select>
                        ) : (
                          <span className="font-mono">{pi.status}</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        {canEdit && pi.status !== 'confirmed' ? (
                          <div className="flex items-center gap-1.5">
                            <input
                              type="text"
                              value={refDraft}
                              onChange={(e) =>
                                setProviderRefDrafts((prev) => ({ ...prev, [pi.id]: e.target.value }))
                              }
                              placeholder="TXN-ID"
                              className="w-28 px-2 py-1 text-xs font-mono border border-slate-300 rounded"
                            />
                            <button
                              type="button"
                              onClick={async () => {
                                try {
                                  await adminUpdatePaymentIntent(pi.id, {
                                    status: pi.status,
                                    providerReference: refDraft.trim(),
                                    note: pi.note,
                                  });
                                  await onReload();
                                  notify(lang === 'fr' ? 'Référence enregistrée.' : 'Reference saved.');
                                } catch {
                                  fail(lang === 'fr' ? 'Échec de sauvegarde.' : 'Save failed.');
                                }
                              }}
                              className="px-2 py-1 text-xs bg-slate-900 text-white rounded"
                            >
                              OK
                            </button>
                          </div>
                        ) : (
                          <span className="font-mono text-xs text-slate-500">
                            {pi.providerReference || '—'}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Team & RBAC Tab
  const handleSaveTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin) return;
    setErrorMsg('');
    try {
      await adminSaveTeamMember({
        uid: teamUid.trim(),
        email: teamEmail.trim(),
        displayName: teamName.trim(),
        role: teamRole,
        isNew: true,
      });
      setTeamUid('');
      setTeamEmail('');
      setTeamName('');
      await onReload();
      notify(lang === 'fr' ? 'Membre administrateur ajouté.' : 'Admin member saved.');
    } catch {
      fail(
        lang === 'fr'
          ? 'Erreur lors de l’ajout. Vérifiez le Firebase UID et l’e-mail.'
          : 'Failed to assign role. Check Firebase UID and email format.',
      );
    }
  };

  return (
    <div className="space-y-6">
      {renderFeedback()}

      {isSuperAdmin ? (
        <form onSubmit={handleSaveTeam} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h3 className="font-display text-base font-semibold text-slate-950">
            {lang === 'fr' ? 'Ajouter un rôle administrateur (RBAC)' : 'Assign Administrator Role (RBAC)'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <input
              type="text"
              required
              placeholder="Firebase UID"
              value={teamUid}
              onChange={(e) => setTeamUid(e.target.value)}
              className="px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
            />
            <input
              type="email"
              required
              placeholder="E-mail Google"
              value={teamEmail}
              onChange={(e) => setTeamEmail(e.target.value)}
              className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              required
              placeholder={lang === 'fr' ? 'Nom affiché' : 'Display name'}
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
            <select
              value={teamRole}
              onChange={(e) => setTeamRole(e.target.value as AdminRole)}
              className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
            >
              <option value="super_admin">super_admin</option>
              <option value="editor">editor</option>
              <option value="viewer">viewer</option>
            </select>
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-electric-600 hover:bg-electric-500 text-white text-sm font-medium rounded-lg"
          >
            {lang === 'fr' ? 'Attribuer le rôle' : 'Assign Role'}
          </button>
        </form>
      ) : (
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600">
          {lang === 'fr'
            ? 'Seul un Super Administrateur peut modifier les habilitations de l’équipe.'
            : 'Only Super Administrators can modify team role assignments.'}
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
            <tr>
              <th className="py-3 px-4">UID</th>
              <th className="py-3 px-4">{lang === 'fr' ? 'Nom' : 'Name'}</th>
              <th className="py-3 px-4">E-mail</th>
              <th className="py-3 px-4">{lang === 'fr' ? 'Rôle' : 'Role'}</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {teamMembers.map((m) => (
              <tr key={m.uid}>
                <td className="py-3 px-4 font-mono text-xs text-slate-500">{m.uid}</td>
                <td className="py-3 px-4 font-medium">{m.displayName}</td>
                <td className="py-3 px-4">{m.email}</td>
                <td className="py-3 px-4 font-mono text-xs">{m.role}</td>
                <td className="py-3 px-4 text-right">
                  {isSuperAdmin && (
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await adminDeleteTeamMember(m.uid);
                          await onReload();
                        } catch {
                          fail(lang === 'fr' ? 'Révocation impossible.' : 'Revoke failed.');
                        }
                      }}
                      className="text-xs text-red-600 hover:underline"
                    >
                      <span>{lang === 'fr' ? 'Révoquer' : 'Revoke'}</span>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
