import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageSquare } from 'lucide-react';
import { CLIENT_SEGMENTS } from '../data/defaultData';
import { useApp } from '../context/AppContext';
import { generateReferenceCode, submitQuoteRequest } from '../lib/firestoreService';
import { ClientSegment, VALIDATION_LIMITS } from '../types/models';

export const QuotePage: React.FC<{ preselectedServiceSlug?: string }> = ({
  preselectedServiceSlug,
}) => {
  const { lang, t, services, navigate } = useApp();

  const [serviceSlug, setServiceSlug] = useState(
    preselectedServiceSlug || services[0]?.slug || 'site-complet',
  );
  const [clientType, setClientType] = useState<ClientSegment>('retail');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [budgetRange, setBudgetRange] = useState(t.quote.budgets[0]);
  const [timeline, setTimeline] = useState(t.quote.timelines[1]);
  const [description, setDescription] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [submittedQuote, setSubmittedQuote] = useState<{
    referenceCode: string;
    whatsappUrl: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedServiceSlug) {
      setServiceSlug(preselectedServiceSlug);
    }
  }, [preselectedServiceSlug]);

  useEffect(() => {
    if (serviceSlug === 'site-vitrine-seulement') {
      setBudgetRange(t.quote.budgets[1]);
    } else if (serviceSlug === 'boutique-simple') {
      setBudgetRange(t.quote.budgets[2]);
    } else {
      setBudgetRange(t.quote.budgets[0]);
    }
  }, [serviceSlug, t]);

  useEffect(() => {
    setTimeline(t.quote.timelines[1]);
  }, [lang, t]);

  const selectedService = services.find((s) => s.slug === serviceSlug) || services[0];

  const openWhatsAppTab = (url: string) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.className = 'hidden';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = clientName.trim();
    const cleanPhone = clientPhone.trim();
    const cleanDesc = description.trim();

    if (cleanName.length < VALIDATION_LIMITS.NAME_MIN) {
      setErrorMsg(t.quote.validationError);
      return;
    }

    const referenceCode = generateReferenceCode('ANG');
    const serviceTitle = selectedService
      ? lang === 'fr'
        ? selectedService.titleFr
        : selectedService.titleEn
      : serviceSlug;

    const whatsappMessage = `Bonjour Ange Kisui, je veux un devis ANGELO WEB. Mon nom : ${cleanName}, Mon besoin : ${serviceTitle}, Mon budget : ${budgetRange}. Référence : ${referenceCode}`;
    const whatsappUrl = `https://wa.me/243813903512?text=${encodeURIComponent(whatsappMessage)}`;

    openWhatsAppTab(whatsappUrl);

    void submitQuoteRequest({
      referenceCode,
      serviceSlug: selectedService?.slug || serviceSlug,
      serviceTitle,
      clientName: cleanName,
      clientEmail: 'whatsapp@angeloweb.cd',
      clientPhone: cleanPhone.length >= 6 ? cleanPhone : '+243 WhatsApp',
      companyName: companyName.trim(),
      clientType,
      budgetRange,
      timeline,
      description:
        cleanDesc.length >= VALIDATION_LIMITS.DESCRIPTION_MIN
          ? cleanDesc
          : `${serviceTitle} — ${budgetRange}`,
      preferredLanguage: lang,
    }).catch(() => {
      // Non-blocking background tracking
    });

    setSubmittedQuote({ referenceCode, whatsappUrl });
  };

  return (
    <main className="bg-slate-50 min-h-[80vh]">
      <section className="bg-midnight-950 text-white py-14 border-b border-midnight-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-electric-400 mb-3">
            {t.quote.kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight text-balance max-w-2xl">
            {t.quote.title}
          </h1>
          <p className="mt-3 text-base text-silver-300 max-w-2xl leading-relaxed">
            {t.quote.subtitle}
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          {submittedQuote ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-emerald-700">
                  <CheckCircle2 className="w-7 h-7 shrink-0" />
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-950">
                    {t.quote.successTitle} — {submittedQuote.referenceCode}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedQuote(null);
                    setDescription('');
                  }}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded-lg transition-colors shrink-0"
                >
                  OK
                </button>
              </div>
              <p className="text-base text-slate-600 leading-relaxed">
                {t.quote.successBody}
              </p>
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                <div>
                  <div className="text-xs text-slate-500">{t.quote.referenceLabel}</div>
                  <div className="font-mono text-xl font-semibold text-slate-950 tabular-nums mt-0.5">
                    {submittedQuote.referenceCode}
                  </div>
                </div>

                <a
                  href={submittedQuote.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full text-center p-[15px] bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl font-bold no-underline transition-colors"
                >
                  <MessageSquare className="w-5 h-5 shrink-0" />
                  <span>{t.quote.submitBtn}</span>
                </a>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedQuote(null);
                    setDescription('');
                  }}
                  className="px-5 py-2.5 bg-slate-950 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors"
                >
                  {t.quote.newQuoteBtn}
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'home' })}
                  className="px-5 py-2.5 bg-white border border-slate-300 text-slate-800 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors"
                >
                  {t.servicesSection.backToHome}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 space-y-6"
              noValidate
            >
              {errorMsg && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl" role="alert">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-1.5">
                    {t.quote.serviceLabel} *
                  </label>
                  <select
                    value={serviceSlug}
                    onChange={(e) => setServiceSlug(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-600/20"
                  >
                    {services.map((svc) => (
                      <option key={svc.slug} value={svc.slug}>
                        {lang === 'fr' ? svc.titleFr : svc.titleEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-1.5">
                    {t.quote.clientTypeLabel} *
                  </label>
                  <select
                    value={clientType}
                    onChange={(e) => setClientType(e.target.value as ClientSegment)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-600/20"
                  >
                    {CLIENT_SEGMENTS.map((seg) => (
                      <option key={seg.id} value={seg.id}>
                        {lang === 'fr' ? seg.labelFr : seg.labelEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-1.5">
                    {t.quote.nameLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={VALIDATION_LIMITS.NAME_MAX}
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-600/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-1.5">
                    {t.quote.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    maxLength={VALIDATION_LIMITS.PHONE_MAX}
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="+243 813 903 512"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-600/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-1.5">
                    {t.quote.budgetLabel} *
                  </label>
                  <select
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-600/20"
                  >
                    {t.quote.budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-1.5">
                    {t.quote.timelineLabel}
                  </label>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-600/20"
                  >
                    {t.quote.timelines.map((tl) => (
                      <option key={tl} value={tl}>
                        {tl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1.5">
                  {t.quote.companyLabel}
                </label>
                <input
                  type="text"
                  maxLength={VALIDATION_LIMITS.COMPANY_MAX}
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-600/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1.5">
                  {t.quote.descriptionLabel}
                </label>
                <textarea
                  rows={4}
                  maxLength={VALIDATION_LIMITS.DESCRIPTION_MAX}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t.quote.descriptionPlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-600/20"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>
                    {lang === 'fr'
                      ? 'Votre demande est envoyée directement à Ange Kisui sur WhatsApp.'
                      : 'Your request is sent directly to Ange Kisui on WhatsApp.'}
                  </span>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>{t.quote.submitBtn}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
};
