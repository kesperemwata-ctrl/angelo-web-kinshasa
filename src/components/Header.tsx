import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AngeloLogo } from './AngeloLogo';

export const Header: React.FC = () => {
  const { lang, setLang, t, route, navigate } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
      active
        ? 'text-electric-600 border-electric-600'
        : 'text-slate-700 border-transparent hover:text-slate-950 hover:border-slate-300'
    }`;

  const handleNav = (fn: () => void) => {
    setMobileOpen(false);
    fn();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark & mark */}
        <button
          type="button"
          onClick={() => handleNav(() => navigate({ name: 'home' }))}
          className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-600 rounded-md"
          aria-label="ANGELO WEB"
        >
          <AngeloLogo variant="dark" size="sm" />
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          <button
            type="button"
            onClick={() => navigate({ name: 'home' })}
            className={navLinkClass(route.name === 'home')}
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={() => navigate({ name: 'services' })}
            className={navLinkClass(route.name === 'services' || route.name === 'service-detail')}
          >
            {t.nav.services}
          </button>
          <button
            type="button"
            onClick={() => navigate({ name: 'portfolio' })}
            className={navLinkClass(route.name === 'portfolio')}
          >
            {t.nav.portfolio}
          </button>
          <button
            type="button"
            onClick={() => navigate({ name: 'contact' })}
            className={navLinkClass(route.name === 'contact')}
          >
            {t.nav.contact}
          </button>
          <button
            type="button"
            onClick={() => navigate({ name: 'admin' })}
            className={navLinkClass(route.name === 'admin')}
          >
            {t.nav.admin}
          </button>
        </nav>

        {/* Zone 3: Language toggle + Primary CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <div
            className="inline-flex items-center p-0.5 bg-slate-100 border border-slate-200 rounded-lg"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => setLang('fr')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                lang === 'fr'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigate({ name: 'quote' })}
            className="px-4 py-2 text-sm font-medium text-white bg-electric-600 hover:bg-electric-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-600"
          >
            {t.nav.requestQuote}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <div
            className="inline-flex items-center p-0.5 bg-slate-100 border border-slate-200 rounded-lg"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => setLang('fr')}
              className={`px-2 py-1 text-xs font-medium rounded-md ${
                lang === 'fr' ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-600'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-1 text-xs font-medium rounded-md ${
                lang === 'en' ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-600'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2.5 text-slate-800 hover:bg-slate-100 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNav(() => navigate({ name: 'home' }))}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={() => handleNav(() => navigate({ name: 'services' }))}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
          >
            {t.nav.services}
          </button>
          <button
            type="button"
            onClick={() => handleNav(() => navigate({ name: 'portfolio' }))}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
          >
            {t.nav.portfolio}
          </button>
          <button
            type="button"
            onClick={() => handleNav(() => navigate({ name: 'contact' }))}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
          >
            {t.nav.contact}
          </button>
          <button
            type="button"
            onClick={() => handleNav(() => navigate({ name: 'payments' }))}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
          >
            {t.payments.kicker}
          </button>
          <button
            type="button"
            onClick={() => handleNav(() => navigate({ name: 'admin' }))}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
          >
            {t.nav.admin}
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleNav(() => navigate({ name: 'quote' }))}
              className="w-full py-3 px-4 text-sm font-medium text-white bg-electric-600 hover:bg-electric-500 rounded-lg transition-colors"
            >
              {t.nav.requestQuote}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
