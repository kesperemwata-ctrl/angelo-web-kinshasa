import React from 'react';
import { useApp } from '../context/AppContext';
import { ContactFormSection } from '../components/ContactFormSection';

export const ContactPage: React.FC = () => {
  const { t } = useApp();

  return (
    <main className="bg-slate-50 min-h-[80vh]">
      <section className="bg-midnight-950 text-white py-14 border-b border-midnight-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-electric-400 mb-3">
            {t.contact.kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight text-balance max-w-2xl">
            {t.contact.title}
          </h1>
          <p className="mt-3 text-base text-silver-300 max-w-2xl leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      <ContactFormSection compactHeading />
    </main>
  );
};
