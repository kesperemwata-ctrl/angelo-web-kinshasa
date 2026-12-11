import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { DEFAULT_PORTFOLIO_DEMO, DEFAULT_SERVICES } from '../data/defaultData';
import { UI_COPY } from '../i18n/translations';
import { auth, googleProvider } from '../lib/firebase';
import {
  fetchPublicSiteContent,
  fetchPublishedPortfolio,
  fetchPublishedServices,
  recordAnalyticsEvent,
  resolveAdminRole,
} from '../lib/firestoreService';
import { AdminRole, Language, PortfolioProject, ServiceItem, SiteContentBlock } from '../types/models';

export type AppRoute =
  | { name: 'home' }
  | { name: 'services' }
  | { name: 'service-detail'; slug: string }
  | { name: 'portfolio' }
  | { name: 'quote'; preselectedServiceSlug?: string }
  | { name: 'contact' }
  | { name: 'payments' }
  | { name: 'admin' };

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (typeof UI_COPY)['fr'];
  route: AppRoute;
  navigate: (next: AppRoute, hashSection?: string) => void;
  services: ServiceItem[];
  portfolio: PortfolioProject[];
  siteContentMap: Record<string, { fr: string; en: string }>;
  getDynamicText: (key: string, fallback: string) => string;
  refreshPublicCatalog: () => Promise<void>;
  authReady: boolean;
  user: User | null;
  adminRole: AdminRole | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

function parseRouteFromLocation(): AppRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/admin') return { name: 'admin' };
  if (path === '/services') return { name: 'services' };
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    if (slug) return { name: 'service-detail', slug };
  }
  if (path === '/portfolio') return { name: 'portfolio' };
  if (path === '/quote') return { name: 'quote' };
  if (path.startsWith('/quote/')) {
    const slug = path.replace('/quote/', '');
    return { name: 'quote', preselectedServiceSlug: slug };
  }
  if (path === '/contact') return { name: 'contact' };
  if (path === '/payments') return { name: 'payments' };
  return { name: 'home' };
}

function routeToPath(route: AppRoute): string {
  switch (route.name) {
    case 'home':
      return '/';
    case 'services':
      return '/services';
    case 'service-detail':
      return `/services/${route.slug}`;
    case 'portfolio':
      return '/portfolio';
    case 'quote':
      return route.preselectedServiceSlug ? `/quote/${route.preselectedServiceSlug}` : '/quote';
    case 'contact':
      return '/contact';
    case 'payments':
      return '/payments';
    case 'admin':
      return '/admin';
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('angelo_lang');
    return saved === 'en' ? 'en' : 'fr';
  });

  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromLocation());
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [portfolio, setPortfolio] = useState<PortfolioProject[]>(DEFAULT_PORTFOLIO_DEMO);
  const [siteContentBlocks, setSiteContentBlocks] = useState<SiteContentBlock[]>([]);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [adminRole, setAdminRole] = useState<AdminRole | null>(null);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
    localStorage.setItem('angelo_lang', nextLang);
    document.documentElement.lang = nextLang;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const refreshPublicCatalog = useCallback(async () => {
    const [svcList, projList, contentList] = await Promise.all([
      fetchPublishedServices(),
      fetchPublishedPortfolio(),
      fetchPublicSiteContent(),
    ]);
    setServices(svcList);
    setPortfolio(projList);
    setSiteContentBlocks(contentList);
  }, []);

  useEffect(() => {
    void refreshPublicCatalog();
  }, [refreshPublicCatalog]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        const role = await resolveAdminRole();
        setAdminRole(role);
      } else {
        setAdminRole(null);
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    const handlePop = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  useEffect(() => {
    const p = routeToPath(route);
    if (route.name !== 'admin') {
      void recordAnalyticsEvent(
        route.name === 'service-detail' ? 'service_view' : 'page_view',
        p,
        lang,
      );
    }
  }, [route, lang]);

  const navigate = useCallback((next: AppRoute, hashSection?: string) => {
    const targetPath = routeToPath(next);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(next);
    if (hashSection) {
      window.setTimeout(() => {
        const el = document.getElementById(hashSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const siteContentMap = useMemo(() => {
    const map: Record<string, { fr: string; en: string }> = {};
    for (const block of siteContentBlocks) {
      map[block.key] = { fr: block.fr, en: block.en };
    }
    return map;
  }, [siteContentBlocks]);

  const getDynamicText = useCallback(
    (key: string, fallback: string) => {
      const entry = siteContentMap[key];
      if (!entry) return fallback;
      return lang === 'fr' ? entry.fr : entry.en;
    },
    [siteContentMap, lang],
  );

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
    const role = await resolveAdminRole();
    setAdminRole(role);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
    setAdminRole(null);
  }, []);

  const value: AppContextValue = {
    lang,
    setLang,
    t: UI_COPY[lang],
    route,
    navigate,
    services,
    portfolio,
    siteContentMap,
    getDynamicText,
    refreshPublicCatalog,
    authReady,
    user,
    adminRole,
    signInWithGoogle,
    signOutUser,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
