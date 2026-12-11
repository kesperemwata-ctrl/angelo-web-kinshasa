import React from 'react';
import { CreditCard, ShieldAlert, Smartphone } from 'lucide-react';
import { COMPANY_INFO, PAYMENT_PROVIDERS_CONFIG } from '../data/defaultData';
import { useApp } from '../context/AppContext';

export const PaymentsPage: React.FC = () => {
  const { lang, t, navigate } = useApp();

  return (
    <main className="bg-white min-h-[80vh]">
      <section className="bg-midnight-950 text-white py-14 border-b border-midnight-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-electric-400 mb-3">
            {t.payments.kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight text-balance max-w-3xl">
            {t.payments.title}
          </h1>
          <p className="mt-3 text-base text-silver-300 max-w-2xl leading-relaxed">
            {t.payments.subtitle}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Honest Verification & Zero-Simulation Policy */}
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl flex items-start gap-4">
            <ShieldAlert className="w-6 h-6 text-electric-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-950">
                {t.payments.honestNoticeTitle}
              </h2>
              <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                {t.payments.honestNoticeBody}
              </p>
            </div>
          </div>

          {/* Official M-Pesa Merchant Number Card */}
          <div className="p-7 bg-midnight-900 text-white rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <Smartphone className="w-7 h-7 text-electric-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold tracking-wider text-electric-400">
                  {t.payments.mpesaTitle}
                </div>
                <div className="font-mono text-2xl font-semibold tabular-nums mt-1">
                  {COMPANY_INFO.mpesaNumber} · +243 813 903 512
                </div>
                <p className="mt-1.5 text-sm text-silver-300">
                  {t.payments.mpesaNote}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate({ name: 'quote' })}
              className="px-5 py-3 bg-electric-600 hover:bg-electric-500 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.requestQuote}
            </button>
          </div>

          {/* 5 Modular Providers */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PAYMENT_PROVIDERS_CONFIG.map((provider) => (
              <div
                key={provider.id}
                className="p-6 bg-white border border-slate-200 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-display text-lg font-semibold text-slate-950">
                      {provider.name}
                    </span>
                    <CreditCard className="w-5 h-5 text-electric-600 shrink-0" />
                  </div>
                  <div className="text-xs text-slate-500 mb-3">
                    {lang === 'fr' ? provider.regionLabelFr : provider.regionLabelEn}
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span className="font-mono">{provider.accountInfo}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800">
                    {lang === 'fr' ? provider.integrationStatusFr : provider.integrationStatusEn}
                  </p>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {lang === 'fr' ? provider.requiresServerApiFr : provider.requiresServerApiEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
