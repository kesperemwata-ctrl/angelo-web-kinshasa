import React, { useState } from 'react';
import { CheckCircle2, MapPin, MessageSquare, Phone, Smartphone } from 'lucide-react';
import { COMPANY_INFO } from '../data/defaultData';
import { useApp } from '../context/AppContext';
import { submitContactMessage } from '../lib/firestoreService';
import { VALIDATION_LIMITS } from '../types/models';

export const ContactFormSection: React.FC<{ compactHeading?: boolean }> = ({
  compactHeading = false,
}) => {
  const { lang, t } = useApp();
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentWhatsappUrl, setSentWhatsappUrl] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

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

    const cleanName = senderName.trim();
    const cleanPhone = senderPhone.trim();
    const cleanSubject = subject.trim();
    const cleanMsg = message.trim();

    if (
      cleanName.length < VALIDATION_LIMITS.NAME_MIN ||
      cleanSubject.length < VALIDATION_LIMITS.SUBJECT_MIN ||
      cleanMsg.length < VALIDATION_LIMITS.MESSAGE_MIN
    ) {
      setErrorMsg(
        lang === 'fr'
          ? 'Veuillez saisir votre nom, l’objet et votre message (min 5 caractères).'
          : 'Please enter your name, subject, and message (min 5 characters).',
      );
      return;
    }

    const whatsappMessage = `Bonjour Ange Kisui (ANGELO WEB). Nom : ${cleanName}${
      cleanPhone ? `, Téléphone : ${cleanPhone}` : ''
    }. Objet : ${cleanSubject}. Message : ${cleanMsg}`;
    const whatsappUrl = `https://wa.me/243813903512?text=${encodeURIComponent(whatsappMessage)}`;

    openWhatsAppTab(whatsappUrl);

    void submitContactMessage({
      senderName: cleanName,
      senderEmail: 'whatsapp@angeloweb.cd',
      senderPhone: cleanPhone,
      subject: cleanSubject,
      message: cleanMsg,
      preferredLanguage: lang,
    }).catch(() => {
      // Non-blocking background tracking
    });

    setSentWhatsappUrl(whatsappUrl);
    setSenderName('');
    setSenderPhone('');
    setSubject('');
    setMessage('');
  };

  return (
    <section id="contact-section" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {!compactHeading && (
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-electric-600 mb-3">
              {t.contact.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight text-balance">
              {t.contact.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {t.contact.subtitle}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Direct Channels Card */}
          <div className="lg:col-span-5 bg-midnight-900 text-white rounded-2xl p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  {t.contact.directChannelsTitle}
                </h3>
                <p className="mt-2 text-sm text-silver-300 leading-relaxed">
                  {COMPANY_INFO.name} · {COMPANY_INFO.parentGroup}
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-midnight-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-electric-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-silver-400">{t.contact.hqTitle}</div>
                    <div className="text-sm font-medium text-white">
                      {lang === 'fr' ? COMPANY_INFO.hqFr : COMPANY_INFO.hqEn}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-electric-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-silver-400">
                      {lang === 'fr' ? 'Téléphone & WhatsApp' : 'Phone & WhatsApp'}
                    </div>
                    <div className="text-sm font-mono tabular-nums text-white">
                      +243 813 903 512 ({COMPANY_INFO.phoneDisplay})
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Smartphone className="w-5 h-5 text-electric-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-silver-400">{t.contact.mpesaLabel}</div>
                    <div className="text-sm font-mono tabular-nums text-white">
                      M-Pesa : {COMPANY_INFO.mpesaNumber}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Functional Action Buttons (+243) */}
            <div className="mt-8 pt-6 border-t border-midnight-700 space-y-3">
              <a
                href={lang === 'fr' ? COMPANY_INFO.whatsappQuoteUrlFr : COMPANY_INFO.whatsappQuoteUrlEn}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-semibold rounded-full transition-colors flex items-center justify-center gap-2 text-center"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>WhatsApp : +243 813 903 512</span>
              </a>
              <a
                href={COMPANY_INFO.telUrl}
                className="w-full py-2.5 px-5 bg-midnight-800/70 hover:bg-midnight-700 border border-midnight-700 text-silver-200 hover:text-white text-sm font-medium rounded-full transition-colors flex items-center justify-center gap-2 text-center"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{t.contact.callAction} (+243 813 903 512)</span>
              </a>
            </div>
          </div>

          {/* Direct Message Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-8">
            <h3 className="font-display text-xl font-semibold text-slate-950 mb-6">
              {t.contact.formTitle}
            </h3>

            {sentWhatsappUrl ? (
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                <div className="flex items-center gap-2 text-emerald-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>{t.contact.successMsg}</span>
                </div>
                <a
                  href={sentWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>{t.contact.sendBtn}</span>
                </a>
                <div>
                  <button
                    type="button"
                    onClick={() => setSentWhatsappUrl('')}
                    className="px-4 py-2 text-sm font-medium text-electric-600 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    {lang === 'fr' ? 'Envoyer un autre message' : 'Send another message'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {errorMsg && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg" role="alert">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      {t.contact.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={VALIDATION_LIMITS.NAME_MAX}
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-600/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      {t.contact.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      maxLength={VALIDATION_LIMITS.PHONE_MAX}
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder="+243 ..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-600/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    {t.contact.subjectLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={VALIDATION_LIMITS.SUBJECT_MAX}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-600/20"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    {t.contact.messageLabel} *
                  </label>
                  <textarea
                    rows={4}
                    required
                    maxLength={VALIDATION_LIMITS.MESSAGE_MAX}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-600/20"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>{t.contact.sendBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
