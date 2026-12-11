import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Briefcase,
  CreditCard,
  Database,
  FileText,
  Image as ImageIcon,
  Layers,
  Lock,
  LogOut,
  Mail,
  Shield,
  Users,
} from 'lucide-react';
import { CLIENT_SEGMENTS } from '../data/defaultData';
import { useApp } from '../context/AppContext';
import {
  adminDeleteClient,
  adminDeleteQuote,
  adminFetchAllPortfolio,
  adminFetchAllServices,
  adminFetchAnalytics,
  adminFetchClients,
  adminFetchMediaAssets,
  adminFetchMessages,
  adminFetchPaymentIntents,
  adminFetchQuotes,
  adminFetchSiteContent,
  adminFetchTeamMembers,
  adminSaveClient,
  adminUpdateMessage,
  adminUpdateQuote,
  seedDefaultCatalogInFirestore,
} from '../lib/firestoreService';
import {
  AdminUser,
  AnalyticsEventRecord,
  ClientRecord,
  ClientSegment,
  ClientStatus,
  ContactMessage,
  MediaAsset,
  PaymentIntentRecord,
  PortfolioProject,
  QuoteRequest,
  QuoteStatus,
  ServiceItem,
  SiteContentBlock,
} from '../types/models';
import { AdminCatalogPanels } from '../components/admin/AdminCatalogPanels';

type AdminTab =
  | 'overview'
  | 'quotes'
  | 'messages'
  | 'clients'
  | 'services'
  | 'portfolio'
  | 'content'
  | 'media'
  | 'payments'
  | 'team';

export const AdminPage: React.FC = () => {
  const {
    lang,
    t,
    navigate,
    authReady,
    user,
    adminRole,
    signInWithGoogle,
    signOutUser,
    refreshPublicCatalog,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [loading, setLoading] = useState(false);
  const [seedStatus, setSeedStatus] = useState('');
  const [loginError, setLoginError] = useState('');
  const [actionError, setActionError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [clients, setClients] = useState<ClientRecord[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioProject[]>([]);
  const [contentBlocks, setContentBlocks] = useState<SiteContentBlock[]>([]);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([]);
  const [paymentIntents, setPaymentIntents] = useState<PaymentIntentRecord[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsEventRecord[]>([]);
  const [teamMembers, setTeamMembers] = useState<AdminUser[]>([]);

  // Quote filtering & editing
  const [quoteSearch, setQuoteSearch] = useState('');
  const [quoteFilter, setQuoteFilter] = useState<'all' | QuoteStatus>('all');
  const [selectedQuoteId, setSelectedQuoteId] = useState<string | null>(null);
  const [quoteNotesDraft, setQuoteNotesDraft] = useState('');
  const [quoteAmountDraft, setQuoteAmountDraft] = useState('0');
  const [quoteStatusDraft, setQuoteStatusDraft] = useState<QuoteStatus>('new');

  // Client form state
  const [editingClientId, setEditingClientId] = useState<string | undefined>(undefined);
  const [clientName, setClientName] = useState('');
  const [clientCompany, setClientCompany] = useState('');
  const [clientSegment, setClientSegment] = useState<ClientSegment>('retail');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientCity, setClientCity] = useState('Kinshasa');
  const [clientCountry, setClientCountry] = useState('RDC');
  const [clientStatus, setClientStatus] = useState<ClientStatus>('active');
  const [clientNotes, setClientNotes] = useState('');

  // Message reply note drafts
  const [replyNotes, setReplyNotes] = useState<Record<string, string>>({});

  const canEdit = adminRole === 'super_admin' || adminRole === 'editor';
  const isSuperAdmin = adminRole === 'super_admin';

  const loadAllAdminData = useCallback(async () => {
    if (!authReady || !user || !adminRole) return;
    setLoading(true);
    try {
      const [qList, mList, cList, sList, pList, cntList, medList, payList, evtList, admList] =
        await Promise.all([
          adminFetchQuotes(),
          adminFetchMessages(),
          adminFetchClients(),
          adminFetchAllServices(),
          adminFetchAllPortfolio(),
          adminFetchSiteContent(),
          adminFetchMediaAssets(),
          adminFetchPaymentIntents(),
          adminFetchAnalytics(),
          adminFetchTeamMembers(),
        ]);
      setQuotes(qList);
      setMessages(mList);
      setClients(cList);
      setServices(sList);
      setPortfolio(pList);
      setContentBlocks(cntList);
      setMediaAssets(medList);
      setPaymentIntents(payList);
      setAnalytics(evtList);
      setTeamMembers(admList);
    } finally {
      setLoading(false);
    }
  }, [authReady, user, adminRole]);

  useEffect(() => {
    void loadAllAdminData();
  }, [loadAllAdminData]);

  const filteredQuotes = useMemo(() => {
    return quotes.filter((q) => {
      if (quoteFilter !== 'all' && q.status !== quoteFilter) return false;
      if (quoteSearch.trim()) {
        const s = quoteSearch.toLowerCase();
        return (
          q.clientName.toLowerCase().includes(s) ||
          q.clientEmail.toLowerCase().includes(s) ||
          q.referenceCode.toLowerCase().includes(s) ||
          q.serviceTitle.toLowerCase().includes(s)
        );
      }
      return true;
    });
  }, [quotes, quoteFilter, quoteSearch]);

  const analyticsBreakdown = useMemo(() => {
    const counts = {
      page_view: 0,
      service_view: 0,
      quote_submitted: 0,
      contact_submitted: 0,
      fr: 0,
      en: 0,
    };
    for (const evt of analytics) {
      if (evt.eventType in counts) {
        counts[evt.eventType] += 1;
      }
      if (evt.language === 'fr') counts.fr += 1;
      if (evt.language === 'en') counts.en += 1;
    }
    return counts;
  }, [analytics]);

  // 1. Auth Loading Gate
  if (!authReady) {
    return (
      <main className="min-h-[75vh] bg-slate-50 flex items-center justify-center p-6">
        <div className="text-sm text-slate-600 font-medium">
          {lang === 'fr' ? 'Vérification de session sécurisée...' : 'Verifying secure session...'}
        </div>
      </main>
    );
  }

  // 2. Login Screen
  if (!user) {
    return (
      <main className="min-h-[75vh] bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-midnight-900 text-white rounded-xl">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold text-slate-950">
                {t.admin.loginTitle}
              </h1>
              <p className="text-xs text-slate-500">ANGELO WEB · RBAC</p>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{t.admin.loginDesc}</p>

          {loginError && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg" role="alert">
              {loginError}
            </div>
          )}

          <button
            type="button"
            disabled={signingIn}
            onClick={async () => {
              setLoginError('');
              setSigningIn(true);
              try {
                await signInWithGoogle();
              } catch (err) {
                setLoginError(
                  lang === 'fr'
                    ? 'Connexion annulée ou bloquée par le navigateur. Autorisez la fenêtre Google pour continuer.'
                    : 'Sign-in cancelled or blocked by your browser. Please allow the Google popup to continue.',
                );
                console.warn('Google sign-in error:', err);
              } finally {
                setSigningIn(false);
              }
            }}
            className="w-full py-3 px-4 bg-electric-600 hover:bg-electric-500 disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            {signingIn
              ? lang === 'fr'
                ? 'Connexion en cours...'
                : 'Signing in...'
              : t.admin.loginButton}
          </button>

          <button
            type="button"
            onClick={() => navigate({ name: 'home' })}
            className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-medium rounded-lg transition-colors"
          >
            {t.admin.backToSite}
          </button>
        </div>
      </main>
    );
  }

  // 3. Unauthorized Gate
  if (!adminRole) {
    return (
      <main className="min-h-[75vh] bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 space-y-5">
          <div className="flex items-center gap-3 text-red-700">
            <Shield className="w-6 h-6 shrink-0" />
            <h1 className="font-display text-xl font-semibold text-slate-950">
              {t.admin.unauthorizedTitle}
            </h1>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">{t.admin.unauthorizedDesc}</p>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-700 space-y-1">
            <div>Email: {user.email}</div>
            <div>UID: {user.uid}</div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="flex-1 py-2.5 px-4 bg-slate-950 text-white text-sm font-medium rounded-lg"
            >
              {t.admin.logoutButton}
            </button>
            <button
              type="button"
              onClick={() => navigate({ name: 'home' })}
              className="flex-1 py-2.5 px-4 border border-slate-300 text-slate-800 text-sm font-medium rounded-lg"
            >
              {t.admin.backToSite}
            </button>
          </div>
        </div>
      </main>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: t.admin.tabs.overview, icon: BarChart3 },
    { id: 'quotes', label: t.admin.tabs.quotes, icon: FileText },
    { id: 'messages', label: t.admin.tabs.messages, icon: Mail },
    { id: 'clients', label: t.admin.tabs.clients, icon: Users },
    { id: 'services', label: t.admin.tabs.services, icon: Layers },
    { id: 'portfolio', label: t.admin.tabs.portfolio, icon: Briefcase },
    { id: 'content', label: t.admin.tabs.content, icon: FileText },
    { id: 'media', label: t.admin.tabs.media, icon: ImageIcon },
    { id: 'payments', label: t.admin.tabs.payments, icon: CreditCard },
    { id: 'team', label: t.admin.tabs.team, icon: Shield },
  ];

  const selectedQuote = quotes.find((q) => q.id === selectedQuoteId) || null;
  const unreadCount = messages.filter((m) => m.status === 'unread').length;

  return (
    <div className="min-h-[85vh] bg-slate-50 flex flex-col lg:flex-row">
      {/* Sidebar Navigation */}
      <aside className="lg:w-64 bg-midnight-950 text-silver-300 border-b lg:border-b-0 lg:border-r border-midnight-800 shrink-0">
        <div className="p-5 border-b border-midnight-800">
          <div className="font-display text-sm font-semibold text-white">
            ANGELO ADMIN
          </div>
          <div className="text-xs text-silver-400 truncate mt-0.5">{user.email}</div>
          <div className="mt-1 font-mono text-[11px] text-electric-400">{adminRole}</div>
        </div>

        <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-2.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-electric-600 text-white'
                    : 'text-silver-300 hover:bg-midnight-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-midnight-800 hidden lg:block">
          <button
            type="button"
            onClick={() => void signOutUser()}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-silver-300 hover:bg-midnight-800 hover:text-white rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>{t.admin.logoutButton}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <main className="flex-1 p-5 sm:p-8 max-w-[1200px] w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
          <div>
            <h1 className="font-display text-2xl font-semibold text-slate-950">
              {t.admin.title}
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">{t.admin.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {canEdit && (
              <button
                type="button"
                onClick={async () => {
                  setActionError('');
                  try {
                    await seedDefaultCatalogInFirestore();
                    await Promise.all([loadAllAdminData(), refreshPublicCatalog()]);
                    setSeedStatus(t.admin.seedSuccess);
                    window.setTimeout(() => setSeedStatus(''), 4000);
                  } catch {
                    setActionError(
                      lang === 'fr'
                        ? 'Erreur lors de la synchronisation du catalogue par défaut.'
                        : 'Failed to synchronize default catalog.',
                    );
                  }
                }}
                className="px-3.5 py-2 bg-white border border-slate-300 hover:border-slate-400 text-slate-800 text-xs font-medium rounded-lg inline-flex items-center gap-2 whitespace-nowrap"
              >
                <Database className="w-3.5 h-3.5 text-electric-600" />
                <span>{t.admin.seedDefaultsBtn}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="lg:hidden px-3 py-2 bg-slate-900 text-white text-xs font-medium rounded-lg"
            >
              {t.admin.logoutButton}
            </button>
          </div>
        </div>

        {!canEdit && (
          <div className="mb-6 p-3.5 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl">
            {t.admin.readOnlyWarning}
          </div>
        )}

        {actionError && (
          <div className="mb-6 p-3.5 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl" role="alert">
            {actionError}
          </div>
        )}

        {seedStatus && (
          <div className="mb-6 p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-xl">
            {seedStatus}
          </div>
        )}

        {loading && (
          <div className="mb-4 text-xs text-slate-500">
            {lang === 'fr' ? 'Synchronisation Firestore...' : 'Synchronizing Firestore...'}
          </div>
        )}

        {/* TAB: OVERVIEW & ANALYTICS */}
        {tab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="text-xs text-slate-500">{t.admin.kpis.totalVisits}</div>
                <div className="font-display text-3xl font-semibold text-slate-950 tabular-nums mt-1">
                  {analytics.length}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="text-xs text-slate-500">{t.admin.kpis.quoteRequests}</div>
                <div className="font-display text-3xl font-semibold text-slate-950 tabular-nums mt-1">
                  {quotes.length}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="text-xs text-slate-500">{t.admin.kpis.unreadMessages}</div>
                <div className="font-display text-3xl font-semibold text-slate-950 tabular-nums mt-1">
                  {unreadCount}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="text-xs text-slate-500">{t.admin.kpis.activeClients}</div>
                <div className="font-display text-3xl font-semibold text-slate-950 tabular-nums mt-1">
                  {clients.length}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h2 className="font-display text-base font-semibold text-slate-950">
                  {lang === 'fr' ? 'Statistiques de fréquentation & conversions' : 'Traffic & Conversion Analytics'}
                </h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-600">{lang === 'fr' ? 'Pages vues' : 'Page views'}</span>
                    <span className="font-mono tabular-nums font-medium">{analyticsBreakdown.page_view}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-600">{lang === 'fr' ? 'Consultations services' : 'Service detail views'}</span>
                    <span className="font-mono tabular-nums font-medium">{analyticsBreakdown.service_view}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-600">{lang === 'fr' ? 'Devis envoyés' : 'Quotes submitted'}</span>
                    <span className="font-mono tabular-nums font-medium">{analyticsBreakdown.quote_submitted}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-slate-600">{lang === 'fr' ? 'Répartition FR / EN' : 'FR / EN split'}</span>
                    <span className="font-mono tabular-nums font-medium">
                      {analyticsBreakdown.fr} FR / {analyticsBreakdown.en} EN
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h2 className="font-display text-base font-semibold text-slate-950">
                  {lang === 'fr' ? 'Dernières demandes de devis' : 'Latest Quote Requests'}
                </h2>
                {quotes.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    {lang === 'fr' ? 'Aucune demande enregistrée.' : 'No quote requests yet.'}
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {quotes.slice(0, 5).map((q) => (
                      <div key={q.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                        <div className="min-w-0">
                          <div className="font-medium text-slate-900 truncate">{q.clientName}</div>
                          <div className="text-xs text-slate-500 truncate">{q.serviceTitle}</div>
                        </div>
                        <span className="font-mono text-xs text-electric-600 shrink-0">{q.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB: QUOTES */}
        {tab === 'quotes' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <input
                type="search"
                value={quoteSearch}
                onChange={(e) => setQuoteSearch(e.target.value)}
                placeholder={lang === 'fr' ? 'Rechercher référence, client, service...' : 'Search reference, client, service...'}
                className="px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg w-full sm:w-72"
              />
              <div className="flex flex-wrap gap-1 p-1 bg-slate-200/70 rounded-lg">
                {(['all', 'new', 'reviewing', 'quoted', 'accepted', 'archived'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setQuoteFilter(st)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md ${
                      quoteFilter === st ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <tr>
                    <th className="py-3 px-4">Ref</th>
                    <th className="py-3 px-4">{lang === 'fr' ? 'Client' : 'Client'}</th>
                    <th className="py-3 px-4">{lang === 'fr' ? 'Service' : 'Service'}</th>
                    <th className="py-3 px-4">{lang === 'fr' ? 'Budget' : 'Budget'}</th>
                    <th className="py-3 px-4">{lang === 'fr' ? 'Statut' : 'Status'}</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredQuotes.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 px-4 text-center text-slate-500">
                        {lang === 'fr' ? 'Aucune demande trouvée.' : 'No matching quotes.'}
                      </td>
                    </tr>
                  ) : (
                    filteredQuotes.map((q) => (
                      <tr key={q.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-mono text-xs">{q.referenceCode}</td>
                        <td className="py-3 px-4">
                          <div className="font-medium text-slate-900">{q.clientName}</div>
                          <div className="text-xs text-slate-500">{q.clientEmail}</div>
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-700">{q.serviceTitle}</td>
                        <td className="py-3 px-4 text-xs">{q.budgetRange}</td>
                        <td className="py-3 px-4 font-mono text-xs">{q.status}</td>
                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedQuoteId(q.id);
                              setQuoteStatusDraft(q.status);
                              setQuoteNotesDraft(q.adminNotes || '');
                              setQuoteAmountDraft(String(q.estimatedAmountUsd || 0));
                            }}
                            className="text-xs font-medium text-electric-600 hover:underline"
                          >
                            {lang === 'fr' ? 'Gérer' : 'Manage'}
                          </button>
                          {isSuperAdmin && (
                            <button
                              type="button"
                              onClick={async () => {
                                await adminDeleteQuote(q.id);
                                await loadAllAdminData();
                              }}
                              className="text-xs text-red-600 hover:underline"
                            >
                              {lang === 'fr' ? 'Suppr.' : 'Del'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {selectedQuote && (
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-semibold text-slate-950">
                    {selectedQuote.referenceCode} — {selectedQuote.clientName}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedQuoteId(null)}
                    className="text-xs text-slate-500 hover:text-slate-800"
                  >
                    {lang === 'fr' ? 'Fermer' : 'Close'}
                  </button>
                </div>
                <div className="text-sm text-slate-700 bg-slate-50 p-4 rounded-lg space-y-1">
                  <div>
                    <strong>{lang === 'fr' ? 'Téléphone' : 'Phone'}:</strong> {selectedQuote.clientPhone}
                  </div>
                  <div>
                    <strong>{lang === 'fr' ? 'Entreprise' : 'Company'}:</strong> {selectedQuote.companyName || '—'}
                  </div>
                  <div>
                    <strong>{lang === 'fr' ? 'Délai' : 'Timeline'}:</strong> {selectedQuote.timeline}
                  </div>
                  <div className="pt-2">{selectedQuote.description}</div>
                </div>

                {canEdit && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">Statut</label>
                      <select
                        value={quoteStatusDraft}
                        onChange={(e) => setQuoteStatusDraft(e.target.value as QuoteStatus)}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      >
                        <option value="new">new</option>
                        <option value="reviewing">reviewing</option>
                        <option value="quoted">quoted</option>
                        <option value="accepted">accepted</option>
                        <option value="archived">archived</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        {lang === 'fr' ? 'Montant estimé (USD)' : 'Estimated USD'}
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={quoteAmountDraft}
                        onChange={(e) => setQuoteAmountDraft(e.target.value)}
                        className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={async () => {
                          setActionError('');
                          try {
                            await adminUpdateQuote(selectedQuote.id, {
                              status: quoteStatusDraft,
                              adminNotes: quoteNotesDraft,
                              estimatedAmountUsd: Number(quoteAmountDraft) || 0,
                            });
                            await loadAllAdminData();
                            setSelectedQuoteId(null);
                          } catch {
                            setActionError(
                              lang === 'fr'
                                ? 'Mise à jour refusée ou invalide. Vérifiez vos droits et les montants saisis.'
                                : 'Update rejected or invalid. Verify your role and input bounds.',
                            );
                          }
                        }}
                        className="w-full py-2 px-4 bg-electric-600 hover:bg-electric-500 text-white text-sm font-medium rounded-lg"
                      >
                        {lang === 'fr' ? 'Enregistrer le suivi' : 'Save Update'}
                      </button>
                    </div>
                    <div className="md:col-span-3">
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        {lang === 'fr' ? 'Notes internes' : 'Internal Notes'}
                      </label>
                      <textarea
                        rows={2}
                        value={quoteNotesDraft}
                        onChange={(e) => setQuoteNotesDraft(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB: MESSAGES */}
        {tab === 'messages' && (
          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
            {messages.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                {lang === 'fr' ? 'Aucun message reçu.' : 'No contact messages yet.'}
              </div>
            ) : (
              messages.map((m) => {
                const draftNote = replyNotes[m.id] ?? m.adminReplyNote ?? '';
                return (
                  <div key={m.id} className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-semibold text-slate-950">{m.senderName}</span>
                        <span className="mx-2 text-slate-400">·</span>
                        <span className="text-xs text-slate-600">{m.senderEmail}</span>
                        {m.senderPhone && (
                          <>
                            <span className="mx-2 text-slate-400">·</span>
                            <span className="font-mono text-xs text-slate-600">{m.senderPhone}</span>
                          </>
                        )}
                      </div>
                      {canEdit ? (
                        <select
                          value={m.status}
                          onChange={async (e) => {
                            setActionError('');
                            try {
                              await adminUpdateMessage(m.id, {
                                status: e.target.value as ContactMessage['status'],
                                adminReplyNote: draftNote,
                              });
                              await loadAllAdminData();
                            } catch {
                              setActionError(
                                lang === 'fr'
                                  ? 'Impossible de mettre à jour le message.'
                                  : 'Unable to update message.',
                              );
                            }
                          }}
                          className="px-2.5 py-1 text-xs border border-slate-300 rounded-md"
                        >
                          <option value="unread">unread</option>
                          <option value="read">read</option>
                          <option value="replied">replied</option>
                          <option value="archived">archived</option>
                        </select>
                      ) : (
                        <span className="font-mono text-xs">{m.status}</span>
                      )}
                    </div>
                    <div className="text-sm font-medium text-slate-800">{m.subject}</div>
                    <p className="text-sm text-slate-600 leading-relaxed">{m.message}</p>
                    {canEdit && (
                      <div className="flex flex-col sm:flex-row gap-2 pt-2">
                        <input
                          type="text"
                          value={draftNote}
                          onChange={(e) =>
                            setReplyNotes((prev) => ({ ...prev, [m.id]: e.target.value }))
                          }
                          placeholder={
                            lang === 'fr' ? 'Note de réponse interne...' : 'Internal reply note...'
                          }
                          className="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={async () => {
                            setActionError('');
                            try {
                              await adminUpdateMessage(m.id, {
                                status: m.status,
                                adminReplyNote: draftNote,
                              });
                              await loadAllAdminData();
                            } catch {
                              setActionError(
                                lang === 'fr'
                                  ? 'Erreur lors de la sauvegarde de la note.'
                                  : 'Failed to save reply note.',
                              );
                            }
                          }}
                          className="px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 whitespace-nowrap"
                        >
                          {lang === 'fr' ? 'Enregistrer note' : 'Save Note'}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* TAB: CLIENTS CRM */}
        {tab === 'clients' && (
          <div className="space-y-6">
            {canEdit && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setActionError('');
                  if (clientName.trim().length < 2 || !clientEmail.includes('@')) {
                    setActionError(
                      lang === 'fr'
                        ? 'Veuillez saisir un nom (min 2 caractères) et un e-mail valide.'
                        : 'Please enter a valid name (min 2 chars) and email.',
                    );
                    return;
                  }
                  try {
                    await adminSaveClient(
                      {
                        name: clientName.trim(),
                        company: clientCompany.trim(),
                        segment: clientSegment,
                        email: clientEmail.trim(),
                        phone: clientPhone.trim(),
                        city: clientCity.trim(),
                        country: clientCountry.trim(),
                        status: clientStatus,
                        notes: clientNotes.trim(),
                      },
                      editingClientId,
                    );
                    setEditingClientId(undefined);
                    setClientName('');
                    setClientCompany('');
                    setClientEmail('');
                    setClientPhone('');
                    setClientNotes('');
                    await loadAllAdminData();
                  } catch {
                    setActionError(
                      lang === 'fr'
                        ? 'Impossible d’enregistrer la fiche client. Vérifiez les champs.'
                        : 'Unable to save client record. Please check input fields.',
                    );
                  }
                }}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
              >
                <h3 className="font-display text-base font-semibold text-slate-950">
                  {editingClientId
                    ? lang === 'fr'
                      ? 'Modifier la fiche client'
                      : 'Edit Client Record'
                    : lang === 'fr'
                      ? 'Ajouter un client au répertoire'
                      : 'Add Client Record'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <input
                    type="text"
                    required
                    placeholder={lang === 'fr' ? 'Nom contact' : 'Contact name'}
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder={lang === 'fr' ? 'Entreprise' : 'Company'}
                    value={clientCompany}
                    onChange={(e) => setClientCompany(e.target.value)}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <select
                    value={clientSegment}
                    onChange={(e) => setClientSegment(e.target.value as ClientSegment)}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  >
                    {CLIENT_SEGMENTS.map((seg) => (
                      <option key={seg.id} value={seg.id}>
                        {lang === 'fr' ? seg.labelFr : seg.labelEn}
                      </option>
                    ))}
                  </select>
                  <select
                    value={clientStatus}
                    onChange={(e) => setClientStatus(e.target.value as ClientStatus)}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  >
                    <option value="lead">lead</option>
                    <option value="active">active</option>
                    <option value="completed">completed</option>
                    <option value="archived">archived</option>
                  </select>
                  <input
                    type="email"
                    required
                    placeholder="E-mail"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="+243 ..."
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Ville"
                    value={clientCity}
                    onChange={(e) => setClientCity(e.target.value)}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Pays"
                    value={clientCountry}
                    onChange={(e) => setClientCountry(e.target.value)}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="flex flex-wrap gap-3">
                  <input
                    type="text"
                    placeholder="Notes"
                    value={clientNotes}
                    onChange={(e) => setClientNotes(e.target.value)}
                    className="flex-1 min-w-[200px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-electric-600 hover:bg-electric-500 text-white text-sm font-medium rounded-lg"
                  >
                    {editingClientId
                      ? lang === 'fr'
                        ? 'Mettre à jour'
                        : 'Update Client'
                      : lang === 'fr'
                        ? 'Ajouter'
                        : 'Add Client'}
                  </button>
                  {editingClientId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingClientId(undefined);
                        setClientName('');
                        setClientCompany('');
                        setClientEmail('');
                        setClientPhone('');
                        setClientNotes('');
                      }}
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
                    <th className="py-3 px-4">{lang === 'fr' ? 'Client' : 'Client'}</th>
                    <th className="py-3 px-4">{lang === 'fr' ? 'Profil' : 'Segment'}</th>
                    <th className="py-3 px-4">Contact</th>
                    <th className="py-3 px-4">{lang === 'fr' ? 'Localisation' : 'Location'}</th>
                    <th className="py-3 px-4">{lang === 'fr' ? 'Statut' : 'Status'}</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {clients.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 px-4 text-center text-slate-500">
                        {lang === 'fr' ? 'Aucun client enregistré.' : 'No client records yet.'}
                      </td>
                    </tr>
                  ) : (
                    clients.map((c) => (
                      <tr key={c.id}>
                        <td className="py-3 px-4">
                          <div className="font-medium text-slate-900">{c.name}</div>
                          <div className="text-xs text-slate-500">{c.company}</div>
                        </td>
                        <td className="py-3 px-4 text-xs">{c.segment}</td>
                        <td className="py-3 px-4 text-xs">
                          <div>{c.email}</div>
                          <div className="font-mono text-slate-500">{c.phone}</div>
                        </td>
                        <td className="py-3 px-4 text-xs">
                          {c.city}, {c.country}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs">{c.status}</td>
                        <td className="py-3 px-4 text-right space-x-2">
                          {canEdit && (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingClientId(c.id);
                                setClientName(c.name);
                                setClientCompany(c.company);
                                setClientSegment(c.segment);
                                setClientEmail(c.email);
                                setClientPhone(c.phone);
                                setClientCity(c.city);
                                setClientCountry(c.country);
                                setClientStatus(c.status);
                                setClientNotes(c.notes);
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
                                await adminDeleteClient(c.id);
                                await loadAllAdminData();
                              }}
                              className="text-xs text-red-600 hover:underline"
                            >
                              {lang === 'fr' ? 'Suppr.' : 'Del'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TABS: SERVICES, PORTFOLIO, CONTENT, MEDIA, PAYMENTS, TEAM */}
        {(tab === 'services' ||
          tab === 'portfolio' ||
          tab === 'content' ||
          tab === 'media' ||
          tab === 'payments' ||
          tab === 'team') && (
          <AdminCatalogPanels
            tab={tab}
            lang={lang}
            canEdit={canEdit}
            isSuperAdmin={isSuperAdmin}
            services={services}
            portfolio={portfolio}
            contentBlocks={contentBlocks}
            mediaAssets={mediaAssets}
            paymentIntents={paymentIntents}
            teamMembers={teamMembers}
            onReload={async () => {
              await Promise.all([loadAllAdminData(), refreshPublicCatalog()]);
            }}
          />
        )}
      </main>
    </div>
  );
};
