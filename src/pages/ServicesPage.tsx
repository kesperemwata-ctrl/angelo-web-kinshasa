import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceBlueprintSvg } from '../components/ServiceBlueprintSvg';

export const ServicesPage: React.FC = () => {
  const { lang, t, services, navigate } = useApp();

  return (
    <main className="bg-white">
      <section className="bg-midnight-950 text-white py-16 border-b border-midnight-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-electric-400 mb-3">
            {t.servicesSection.kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white max-w-3xl text-balance">
            {t.servicesSection.title}
          </h1>
          <p className="mt-4 text-base text-silver-300 max-w-2xl leading-relaxed">
            {t.servicesSection.subtitle}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {services.map((svc, index) => {
            const title = lang === 'fr' ? svc.titleFr : svc.titleEn;
            const fullDesc = lang === 'fr' ? svc.fullDescFr : svc.fullDescEn;
            const benefits = lang === 'fr' ? svc.benefitsFr : svc.benefitsEn;
            const num = String(index + 1).padStart(2, '0');

            return (
              <article
                key={svc.id}
                className="border border-slate-200 rounded-2xl overflow-hidden bg-white grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-5 bg-midnight-950 min-h-[240px]">
                  <ResilientImage
                    src={svc.imageUrl}
                    alt={title}
                    fallbackTitle={title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-8 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-xs font-semibold text-electric-600 tabular-nums mb-2">
                      {num}.
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-slate-950">
                      {title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {fullDesc}
                    </p>
                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {benefits.slice(0, 4).map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-electric-600 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigate({ name: 'service-detail', slug: svc.slug })}
                      className="px-4 py-2.5 bg-slate-950 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                    >
                      <span>{t.servicesSection.viewDetails}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate({ name: 'quote', preselectedServiceSlug: svc.slug })}
                      className="px-4 py-2.5 bg-electric-600 hover:bg-electric-500 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
                    >
                      {t.servicesSection.requestQuote}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};

export const ServiceDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, t, services, navigate } = useApp();
  const service = services.find((s) => s.slug === slug) || services[0];

  if (!service) return null;

  const title = lang === 'fr' ? service.titleFr : service.titleEn;
  const shortDesc = lang === 'fr' ? service.shortDescFr : service.shortDescEn;
  const fullDesc = lang === 'fr' ? service.fullDescFr : service.fullDescEn;
  const benefits = lang === 'fr' ? service.benefitsFr : service.benefitsEn;
  const deliverables = lang === 'fr' ? service.deliverablesFr : service.deliverablesEn;
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <main className="bg-white">
      {/* Header Banner */}
      <section className="bg-midnight-950 text-white py-16 border-b border-midnight-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate({ name: 'services' })}
            className="inline-flex items-center gap-2 text-xs font-medium text-silver-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.servicesSection.allServicesBtn}</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-electric-400 mb-3">
                ANGELO WEB · {t.servicesSection.kicker}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight text-balance">
                {title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-silver-300 leading-relaxed max-w-2xl">
                {shortDesc}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate({ name: 'quote', preselectedServiceSlug: service.slug })}
                  className="px-6 py-3.5 bg-electric-600 hover:bg-electric-500 text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>{t.servicesSection.requestQuote}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'contact' })}
                  className="px-5 py-3.5 bg-midnight-800 hover:bg-midnight-700 border border-midnight-700 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
                >
                  {t.nav.contact}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-midnight-700 min-h-[250px]">
              <ResilientImage
                src={service.imageUrl}
                alt={title}
                fallbackTitle={title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Description, Benefits, Deliverables & Architectural Schematic */}
      <section className="py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-slate-950 mb-4">
                {lang === 'fr' ? 'Présentation technique & approche' : 'Technical Overview & Approach'}
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                {fullDesc}
              </p>
            </div>

            <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
              <h3 className="font-display text-lg font-semibold text-slate-950 mb-4">
                {t.servicesSection.benefitsTitle}
              </h3>
              <ul className="space-y-3">
                {benefits.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-electric-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <ServiceBlueprintSvg slug={service.slug} />

            <div className="p-6 bg-white border border-slate-200 rounded-xl">
              <div className="flex items-center gap-2 mb-4">
                <Layers className="w-5 h-5 text-electric-600" />
                <h3 className="font-display text-lg font-semibold text-slate-950">
                  {t.servicesSection.deliverablesTitle}
                </h3>
              </div>
              <ul className="space-y-3">
                {deliverables.map((deliv, idx) => (
                  <li key={deliv} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="font-mono text-xs font-semibold text-electric-600 tabular-nums mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => navigate({ name: 'quote', preselectedServiceSlug: service.slug })}
                  className="w-full py-3 px-4 bg-electric-600 hover:bg-electric-500 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  {t.servicesSection.requestQuote}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-slate-950 mb-8">
            {t.servicesSection.otherServicesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {others.slice(0, 4).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => navigate({ name: 'service-detail', slug: s.slug })}
                className="text-left p-5 bg-white border border-slate-200 hover:border-electric-500 rounded-xl transition-colors"
              >
                <div className="font-display text-base font-semibold text-slate-950">
                  {lang === 'fr' ? s.titleFr : s.titleEn}
                </div>
                <div className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                  {lang === 'fr' ? s.shortDescFr : s.shortDescEn}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
