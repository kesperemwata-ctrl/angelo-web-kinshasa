import React from 'react';
import { COMPANY_INFO } from '../data/defaultData';
import { useApp } from '../context/AppContext';
import { AngeloLogo } from './AngeloLogo';

export const Footer: React.FC = () => {
  const { lang, t, services, navigate } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-midnight-950 text-silver-300 border-t border-midnight-800">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <AngeloLogo variant="light" size="md" />
            <p className="text-sm text-silver-400 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="pt-1 text-xs text-silver-400 space-y-1">
              <div>
                <span className="text-white font-medium">{COMPANY_INFO.parentGroup}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{lang === 'fr' ? COMPANY_INFO.hqFr : COMPANY_INFO.hqEn}</span>
              </div>
              <div>{lang === 'fr' ? COMPANY_INFO.marketFr : COMPANY_INFO.marketEn}</div>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'home' })}
                  className="hover:text-white transition-colors text-left"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'services' })}
                  className="hover:text-white transition-colors text-left"
                >
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'portfolio' })}
                  className="hover:text-white transition-colors text-left"
                >
                  {t.nav.portfolio}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'quote' })}
                  className="hover:text-white transition-colors text-left"
                >
                  {t.nav.requestQuote}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'payments' })}
                  className="hover:text-white transition-colors text-left"
                >
                  {lang === 'fr' ? 'Paiements' : 'Payments'}
                </button>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.slice(0, 6).map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => navigate({ name: 'service-detail', slug: svc.slug })}
                    className="hover:text-white transition-colors text-left line-clamp-1"
                  >
                    {lang === 'fr' ? svc.titleFr : svc.titleEn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={COMPANY_INFO.telUrl}
                  className="hover:text-white transition-colors font-mono tabular-nums"
                >
                  +243 {COMPANY_INFO.phoneDisplay.slice(1)} ({COMPANY_INFO.phoneDisplay})
                </a>
              </li>
              <li>
                <a
                  href={lang === 'fr' ? COMPANY_INFO.whatsappQuoteUrlFr : COMPANY_INFO.whatsappQuoteUrlEn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: +243 813 903 512
                </a>
              </li>
              <li className="text-silver-400 font-mono tabular-nums">
                M-Pesa: {COMPANY_INFO.mpesaNumber}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-midnight-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-silver-400">
          <div className="flex flex-wrap items-center gap-3">
            <span>© {year} {COMPANY_INFO.name}</span>
            <span aria-hidden="true">·</span>
            <span>{COMPANY_INFO.parentGroup}</span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.legalNote}</span>
          </div>
          <button
            type="button"
            onClick={() => navigate({ name: 'admin' })}
            className="text-silver-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            {t.footer.adminAccess}
          </button>
        </div>
      </div>
    </footer>
  );
};
