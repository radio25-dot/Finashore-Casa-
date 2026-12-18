import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  FINASHORE_PROFILE,
  JOB_OFFERS,
  SEO_FAQS,
  SERVICE_PILLARS,
} from '../data/finashoreData';
import { SafeImage } from './FinashoreBrand';

interface ServicesSectionProps {
  onRequestQuote: (serviceTitle: string) => void;
}

export function ServicesSection({ onRequestQuote }: ServicesSectionProps) {
  return (
    <section aria-labelledby="services-heading" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-[#0284C7] mb-1">
            Externalisation &amp; Relation Client B2B
          </p>
          <h2
            id="services-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance"
          >
            Nos pôles d’expertise à Casablanca Sidi Maarouf
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onRequestQuote('Audit Relation Client sur mesure')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0B2A6B] text-white text-sm font-semibold rounded-xl hover:bg-[#0F3D91] transition-colors whitespace-nowrap shrink-0"
        >
          Demander un devis B2B
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Asymmetric editorial capability cards with adjacent SLA metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SERVICE_PILLARS.map((service) => (
          <article
            key={service.id}
            className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
          >
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <span className="font-display text-sm font-bold text-[#0284C7] tabular-nums">
                  {service.number}.
                </span>
                <span className="font-display text-sm font-bold text-slate-900 tabular-nums">
                  {service.proofMetric}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {service.summary}
              </p>
              <ul className="space-y-2 mb-5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500">{service.proofContext}</span>
              <button
                type="button"
                onClick={() => onRequestQuote(service.title)}
                className="text-xs font-semibold text-[#0B2A6B] hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0"
              >
                Lancer ce pôle →
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Infrastructure & Compliance Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 overflow-hidden rounded-xl min-h-[200px]">
          <SafeImage
            src="/src/assets/images/finashore_plateau_casablanca_1797581720364.jpg"
            alt="Plateau opérationnel Finashore à Sidi Maarouf Casablanca"
            fallbackTitle="Plateau Finashore Sidi Maarouf"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Une infrastructure nearshore sécurisée au cœur de Sidi Maarouf
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Finashore combine proximité culturelle avec les marchés francophones et
            européens, redondance fibre optique multi-opérateurs et gouvernance stricte
            de la donnée pour déployer vos équipes dédiées en moins de 15 jours.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-slate-100">
            <div>
              <p className="font-display text-lg font-bold text-slate-900 tabular-nums">
                350+
              </p>
              <p className="text-xs text-slate-500">Positions actives</p>
            </div>
            <div>
              <p className="font-display text-lg font-bold text-slate-900 tabular-nums">
                &lt; 18 s
              </p>
              <p className="text-xs text-slate-500">Délai de réponse</p>
            </div>
            <div>
              <p className="font-display text-lg font-bold text-slate-900 tabular-nums">
                24/7
              </p>
              <p className="text-xs text-slate-500">Continuité multilingue</p>
            </div>
            <div>
              <p className="font-display text-lg font-bold text-slate-900">
                ISO 27001
              </p>
              <p className="text-xs text-slate-500">Sécurité &amp; RGPD</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface CareersSectionProps {
  onApplyForJob: (jobTitle: string) => void;
}

export function CareersSection({ onApplyForJob }: CareersSectionProps) {
  return (
    <section aria-labelledby="careers-heading" className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <p className="text-xs font-semibold text-[#0284C7] mb-1">
          Recrutement Centre d’Appel · Sidi Maarouf
        </p>
        <h2
          id="careers-heading"
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance"
        >
          Rejoignez les équipes Finashore à Casablanca
        </h2>
        <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
          CDI dès le premier jour, rémunération motivante, mutuelle santé, transport
          assuré et évolution interne accompagnée par la Finashore Academy à Sidi
          Maarouf.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {JOB_OFFERS.map((job) => (
          <article
            key={job.id}
            className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                <span className="font-semibold text-[#0284C7]">{job.department}</span>
                <span aria-hidden="true">·</span>
                <span>{job.contract}</span>
                <span aria-hidden="true">·</span>
                <span>{job.location}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                {job.title}
              </h3>
              <p className="text-xs text-slate-600 mb-4">
                {job.languages} · {job.schedule}
              </p>

              <ul className="space-y-2 mb-5">
                {job.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2
                      className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500">Réponse RH sous 48 h</span>
              <button
                type="button"
                onClick={() => onApplyForJob(job.title)}
                className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-xl hover:bg-[#0B2A6B] transition-colors whitespace-nowrap shrink-0"
              >
                Postuler à ce poste
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

interface ContactAndSeoSectionProps {
  initialMode: 'b2b' | 'candidate';
  preselectedSubject: string;
}

export function ContactAndSeoSection({
  initialMode,
  preselectedSubject,
}: ContactAndSeoSectionProps) {
  const [mode, setMode] = useState<'b2b' | 'candidate'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(preselectedSubject);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    setMode(initialMode);
    if (preselectedSubject) {
      setSubject(preselectedSubject);
      setSubmitted(false);
    }
  }, [initialMode, preselectedSubject]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Merci d’indiquer votre nom complet.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Merci de saisir une adresse email valide.');
      return;
    }
    const cleanPhone = phone.replace(/\s+/g, '');
    if (cleanPhone.length < 8) {
      setErrorMsg('Merci d’indiquer un numéro de téléphone joignable.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section aria-labelledby="contact-heading" className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Form Card */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#0284C7] mb-1">
                Contact Direct · Casablanca Sidi Maarouf
              </p>
              <h2
                id="contact-heading"
                className="font-display text-2xl font-bold text-slate-900"
              >
                {mode === 'b2b'
                  ? 'Demander un devis ou un audit B2B'
                  : 'Déposer une candidature à Sidi Maarouf'}
              </h2>
            </div>

            {/* Interactive Segmented Mode Toggle */}
            <div className="inline-flex p-1 bg-slate-100 rounded-xl shrink-0 self-start">
              <button
                type="button"
                onClick={() => {
                  setMode('b2b');
                  setSubmitted(false);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  mode === 'b2b'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Entreprise B2B
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('candidate');
                  setSubmitted(false);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  mode === 'candidate'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Candidat CDI
              </button>
            </div>
          </div>

          {submitted ? (
            <div className="py-8 px-6 bg-slate-50 border border-slate-200 rounded-xl text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#0284C7] mx-auto" />
              <h3 className="font-display text-lg font-bold text-slate-900">
                {mode === 'b2b'
                  ? 'Votre demande B2B a bien été enregistrée'
                  : 'Votre candidature a bien été transmise'}
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Merci {fullName}.{' '}
                {mode === 'b2b'
                  ? 'Un directeur de clientèle Finashore à Casablanca vous recontactera sous 24 heures ouvrées.'
                  : 'Notre équipe recrutement à Sidi Maarouf étudie votre profil et vous contactera sous 48 heures.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFullName('');
                  setEmail('');
                  setPhone('');
                  setMessage('');
                }}
                className="px-4 py-2 text-xs font-semibold text-[#0B2A6B] hover:underline"
              >
                Envoyer une autre demande
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {errorMsg && (
                <div
                  role="alert"
                  className="px-4 py-3 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="fn-fullname"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Nom complet
                  </label>
                  <input
                    id="fn-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={mode === 'b2b' ? 'Ex : Mehdi Alaoui' : 'Ex : Sara Idrissi'}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0284C7]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="fn-phone"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Téléphone
                  </label>
                  <input
                    id="fn-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 6 00 00 00 00"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0284C7]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="fn-email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Email professionnel ou personnel
                  </label>
                  <input
                    id="fn-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nom@entreprise.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0284C7]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="fn-subject"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {mode === 'b2b' ? 'Pôle souhaité / Société' : 'Poste visé à Sidi Maarouf'}
                  </label>
                  <input
                    id="fn-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={
                      mode === 'b2b'
                        ? 'Ex : Service Client 15 positions'
                        : 'Ex : Conseiller Clientèle Francophone'
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0284C7]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="fn-message"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {mode === 'b2b'
                    ? 'Précisez votre besoin (langues, volume, horaires)'
                    : 'Présentez votre expérience et niveau de langue'}
                </label>
                <textarea
                  id="fn-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    mode === 'b2b'
                      ? 'Décrivez vos objectifs de relation client ou télévente...'
                      : 'Votre niveau en français/anglais et votre disponibilité...'
                  }
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#0284C7]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 bg-[#0B2A6B] text-white text-sm font-semibold rounded-xl hover:bg-[#0F3D91] transition-colors whitespace-nowrap"
              >
                {mode === 'b2b' ? 'Envoyer ma demande de devis' : 'Envoyer ma candidature'}
              </button>
            </form>
          )}
        </div>

        {/* Sidi Maarouf Local SEO Address & Campus Card */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
          <div className="h-44 overflow-hidden">
            <SafeImage
              src="/src/assets/images/finashore_sidi_maarouf_campus_1797581723370.jpg"
              alt="Siège Finashore à Sidi Maarouf, Casablanca"
              fallbackTitle="Finashore Sidi Maarouf"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-3">
                Finashore · Siège Casablanca Sidi Maarouf
              </h3>
              <address className="not-italic space-y-2.5 text-sm text-slate-600">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{FINASHORE_PROFILE.addressShort}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
                  <a
                    href="tel:+212522473722"
                    className="hover:text-[#0B2A6B] font-medium transition-colors"
                  >
                    {FINASHORE_PROFILE.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${
                      mode === 'b2b'
                        ? FINASHORE_PROFILE.email
                        : FINASHORE_PROFILE.careersEmail
                    }`}
                    className="hover:text-[#0B2A6B] font-medium transition-colors"
                  >
                    {mode === 'b2b'
                      ? FINASHORE_PROFILE.email
                      : FINASHORE_PROFILE.careersEmail}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
                  <span>Opérations 24/7 · Accueil candidats Lun–Ven 9h–18h</span>
                </p>
              </address>
            </div>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span>Tramway T1</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span>ISO 27001</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span>FR · EN · ES</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visible SEO FAQ Section matching JSON-LD */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
          <h3 className="font-display text-lg font-bold text-slate-900">
            Questions fréquentes sur Finashore à Sidi Maarouf, Casablanca
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SEO_FAQS.map((faq) => (
            <div key={faq.question} className="space-y-1.5">
              <h4 className="font-display text-sm font-bold text-slate-900">
                {faq.question}
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
