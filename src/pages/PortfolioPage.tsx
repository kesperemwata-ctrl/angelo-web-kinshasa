import React, { useMemo, useState } from 'react';
import { ExternalLink, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ResilientImage } from '../components/ResilientImage';
import { PortfolioCategory } from '../types/models';

export const PortfolioPage: React.FC = () => {
  const { lang, t, portfolio, navigate } = useApp();
  const [filter, setFilter] = useState<'all' | PortfolioCategory>('all');

  const categories: ('all' | PortfolioCategory)[] = [
    'all',
    'web',
    'ecommerce',
  ];

  const filtered = useMemo(() => {
    if (filter === 'all') return portfolio;
    return portfolio.filter((p) => p.category === filter);
  }, [portfolio, filter]);

  return (
    <main className="bg-white min-h-[75vh]">
      <section className="bg-midnight-950 text-white py-16 border-b border-midnight-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-electric-400 mb-3">
            {t.portfolio.kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white max-w-3xl text-balance">
            {t.portfolio.title}
          </h1>
          <p className="mt-4 text-base text-silver-300 max-w-2xl leading-relaxed">
            {t.portfolio.subtitle}
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Transparency Notice */}
          <div className="mb-8 p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3 text-sm text-slate-700">
            <Info className="w-5 h-5 text-electric-600 shrink-0 mt-0.5" />
            <span>{t.portfolio.demoNotice}</span>
          </div>

          {/* Interactive Category Filter Bar */}
          <div className="mb-10 flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit">
            {categories.map((cat) => {
              const label =
                cat === 'all' ? t.portfolio.filterAll : t.portfolio.categories[cat] || cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    filter === cat
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          {filtered.length === 0 ? (
            <div className="p-12 text-center border border-slate-200 rounded-2xl bg-slate-50">
              <p className="text-sm text-slate-600">
                {lang === 'fr'
                  ? 'Aucun projet publié dans cette catégorie pour le moment.'
                  : 'No published projects in this category yet.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filtered.map((proj) => (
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
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2 mb-2">
                        <span className="font-semibold text-electric-600">
                          {proj.isDemo ? t.portfolio.demoBadge : t.portfolio.liveBadge}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{t.portfolio.categories[proj.category]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{lang === 'fr' ? proj.clientSectorFr : proj.clientSectorEn}</span>
                      </div>
                      <h2 className="font-display text-xl font-semibold text-slate-950">
                        {lang === 'fr' ? proj.titleFr : proj.titleEn}
                      </h2>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {lang === 'fr' ? proj.summaryFr : proj.summaryEn}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs font-mono text-slate-500">
                        {proj.techStack.join(' · ')}
                      </span>
                      <div className="flex items-center gap-3">
                        {proj.demoUrl && (
                          <a
                            href={proj.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-electric-600 hover:underline whitespace-nowrap"
                          >
                            <span>{t.portfolio.openDemo}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => navigate({ name: 'quote' })}
                          className="text-xs font-medium text-slate-900 hover:text-electric-600 whitespace-nowrap"
                        >
                          {t.nav.requestQuote}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
