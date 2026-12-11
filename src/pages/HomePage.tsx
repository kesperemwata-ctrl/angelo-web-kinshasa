import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  Compass,
  Cpu,
  Globe,
  Layers,
  MessageSquare,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Workflow,
} from 'lucide-react';
import { CLIENT_SEGMENTS, COMPANY_INFO, GENERATED_MEDIA } from '../data/defaultData';
import { useApp } from '../context/AppContext';
import { ContactFormSection } from '../components/ContactFormSection';
import { ResilientImage } from '../components/ResilientImage';

function getServiceIcon(name: string) {
  switch (name) {
    case 'Globe':
      return Globe;
    case 'ShoppingBag':
      return ShoppingBag;
    case 'Cpu':
      return Cpu;
    case 'Smartphone':
      return Smartphone;
    case 'Layers':
      return Layers;
    case 'Workflow':
      return Workflow;
    case 'Server':
      return Server;
    default:
      return Compass;
  }
}

export const HomePage: React.FC = () => {
  const { lang, t, services, portfolio, navigate, getDynamicText } = useApp();

  const heroHeadline = getDynamicText('hero.headline', t.hero.headline);
  const heroSubheadline = getDynamicText('hero.subheadline', t.hero.subheadline);

  return (
    <main>
      {/* 1. HERO BANNER */}
      <section className="relative bg-midnight-950 text-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Proposition Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <p className="text-xs font-semibold tracking-widest text-electric-400 mb-4">
                {t.hero.kicker}
              </p>
              <h1
                className="font-display font-semibold tracking-tight text-white leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
              >
                {heroHeadline}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-silver-300 leading-relaxed max-w-xl">
                {heroSubheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate({ name: 'quote' })}
                  className="px-6 py-3.5 bg-electric-600 hover:bg-electric-500 text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'services' })}
                  className="px-6 py-3.5 bg-midnight-800 hover:bg-midnight-700 border border-midnight-700 text-silver-100 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {t.hero.secondaryCta}
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-midnight-800 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-silver-400">
                <span>{t.hero.groupLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.hqLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.marketLabel}</span>
              </div>
            </motion.div>

            {/* Right Dominant Architectural Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-midnight-700 min-h-[300px] lg:min-h-[420px]"
            >
              <ResilientImage
                src={GENERATED_MEDIA.heroArchitecture}
                alt={
                  lang === 'fr'
                    ? 'Architecture technologique moderne ANGELO WEB'
                    : 'ANGELO WEB modern corporate technology architecture'
                }
                fallbackTitle={COMPANY_INFO.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/90 via-midnight-950/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-mono tracking-wider text-electric-400">
                    {COMPANY_INFO.slogan}
                  </div>
                  <div className="text-sm font-medium text-white mt-0.5">
                    {lang === 'fr' ? COMPANY_INFO.hqFr : COMPANY_INFO.hqEn}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 4-column Architectural Strip below the split */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-midnight-800">
            {t.hero.pillars.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="text-xs text-silver-400">{item.label}</div>
                <div className="text-sm font-semibold text-white">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. PRÉSENTATION DE L'ENTREPRISE */}
      <section id="about-section" className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 min-h-[280px]">
              <ResilientImage
                src={GENERATED_MEDIA.aboutStudio}
                alt={
                  lang === 'fr'
                    ? 'ANGELO WEB — Création de sites web à Kinshasa'
                    : 'ANGELO WEB — Website creation in Kinshasa'
                }
                fallbackTitle="ANGELO GROUP"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-electric-600 mb-3">
                  {t.about.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight text-balance">
                  {t.about.title}
                </h2>
              </div>
              <p className="text-base font-medium text-slate-800 leading-relaxed">
                {t.about.lead}
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                {t.about.body}
              </p>

              <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="text-xs font-semibold text-electric-600 mb-1">
                  {t.about.visionTitle}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {t.about.visionBody}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-slate-200">
                {t.about.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display text-2xl font-semibold text-slate-950 tabular-nums">
                      {stat.number}
                    </div>
                    <div className="text-xs text-slate-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES PRINCIPAUX */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-electric-600 mb-3">
                {t.servicesSection.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight text-balance">
                {t.servicesSection.title}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {t.servicesSection.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ name: 'services' })}
              className="px-5 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:border-slate-400 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              {t.servicesSection.allServicesBtn}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((svc, idx) => {
              const Icon = getServiceIcon(svc.iconName);
              const title = lang === 'fr' ? svc.titleFr : svc.titleEn;
              const shortDesc = lang === 'fr' ? svc.shortDescFr : svc.shortDescEn;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <article
                  key={svc.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-electric-500/60 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                        {num}.
                      </span>
                      <Icon className="w-5 h-5 text-electric-600" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-slate-950 leading-snug">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => navigate({ name: 'service-detail', slug: svc.slug })}
                      className="text-sm font-medium text-electric-600 hover:text-electric-500 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <span>{t.servicesSection.viewDetails}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. AVANTAGES DE L'ENTREPRISE */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-electric-600 mb-3">
              {t.advantages.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight text-balance">
              {t.advantages.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.advantages.items.map((item, idx) => (
              <div
                key={item.title}
                className="p-7 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-4"
              >
                <ShieldCheck className="w-6 h-6 text-electric-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-950">
                    0{idx + 1}. {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MÉTHODE DE TRAVAIL */}
      <section className="py-20 bg-midnight-900 text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-electric-400 mb-3">
              {t.method.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight text-balance">
              {t.method.title}
            </h2>
            <p className="mt-3 text-base text-silver-300 leading-relaxed">
              {t.method.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.method.steps.map((step) => (
              <div
                key={step.num}
                className="p-6 bg-midnight-800/70 border border-midnight-700 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-sm font-semibold text-electric-400 tabular-nums mb-4">
                    {step.num}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-silver-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. NOS CLIENTS (7 SEGMENTS) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-electric-600 mb-3">
              {t.clients.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight text-balance">
              {t.clients.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {t.clients.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CLIENT_SEGMENTS.map((seg) => (
              <div
                key={seg.id}
                className="p-5 bg-slate-50 border border-slate-200 rounded-xl hover:border-slate-300 transition-colors"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <Building2 className="w-4 h-4 text-electric-600 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold text-slate-950">
                    {lang === 'fr' ? seg.labelFr : seg.labelEn}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {lang === 'fr' ? seg.descFr : seg.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. RÉALISATIONS / PORTFOLIO (DÉMONSTRATIONS CLAIREMENT IDENTIFIÉES) */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-electric-600 mb-3">
                {t.portfolio.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight text-balance">
                {t.portfolio.title}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {t.portfolio.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ name: 'portfolio' })}
              className="px-5 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:border-slate-400 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              {lang === 'fr' ? 'Explorer le portfolio' : 'View full portfolio'}
            </button>
          </div>

          <div className="mb-8 p-4 bg-white border border-slate-200 rounded-xl text-sm text-slate-700">
            {t.portfolio.demoNotice}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolio.slice(0, 4).map((proj) => (
              <article
                key={proj.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-midnight-950 overflow-hidden">
                  <ResilientImage
                    src={proj.imageUrl}
                    alt={lang === 'fr' ? proj.titleFr : proj.titleEn}
                    fallbackTitle={lang === 'fr' ? proj.titleFr : proj.titleEn}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2 mb-2">
                      <span className="font-semibold text-electric-600">
                        {proj.isDemo ? t.portfolio.demoBadge : t.portfolio.liveBadge}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{lang === 'fr' ? proj.clientSectorFr : proj.clientSectorEn}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-slate-950">
                      {lang === 'fr' ? proj.titleFr : proj.titleEn}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {lang === 'fr' ? proj.summaryFr : proj.summaryEn}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4 text-xs text-slate-500">
                    <span className="truncate">{proj.techStack.join(' · ')}</span>
                    {proj.demoUrl && (
                      <a
                        href={proj.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-electric-600 hover:underline whitespace-nowrap shrink-0"
                      >
                        {t.portfolio.openDemo}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. APPEL À L'ACTION */}
      <section className="py-16 bg-midnight-950 text-white border-t border-midnight-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white text-balance">
              {t.ctaBand.title}
            </h2>
            <p className="mt-2 text-base text-silver-300 leading-relaxed">
              {t.ctaBand.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate({ name: 'quote' })}
              className="px-6 py-3.5 bg-electric-600 hover:bg-electric-500 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
            >
              {t.ctaBand.button}
            </button>
            <a
              href={lang === 'fr' ? COMPANY_INFO.whatsappQuoteUrlFr : COMPANY_INFO.whatsappQuoteUrlEn}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 bg-midnight-800 hover:bg-midnight-700 border border-midnight-700 text-white text-sm font-medium rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.ctaBand.whatsappBtn}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 9. FORMULAIRE DE CONTACT */}
      <ContactFormSection />
    </main>
  );
};
