import { useState, FormEvent, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  Send, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Building2, 
  Globe2, 
  FileText, 
  AlertCircle,
  HelpCircle,
  Clock,
  Sparkles
} from 'lucide-react';
import { COMPANY_PROFILE, GLOBAL_COUNTRIES } from '../data/initialData';
import { useTranslation } from '../i18n/LanguageContext';
import { ContactInquiry } from '../types';
import { trackMetaEvent } from '../utils/analytics';

interface ContactSectionProps {
  prefilledService?: string;
  prefilledBooking?: {
    origin: string;
    destination: string;
    weight: number;
    courierName: string;
    estimatedPriceUSD: number;
  } | null;
  onOpenSSLModal: () => void;
  onInquirySubmitted?: (newInquiry: ContactInquiry) => void;
}

export default function ContactSection({ 
  prefilledService, 
  prefilledBooking, 
  onOpenSSLModal,
  onInquirySubmitted
}: ContactSectionProps) {
  const { ui } = useTranslation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [inquiryType, setInquiryType] = useState<string>('Permintaan Penawaran (RFQ)');
  const [originCountry, setOriginCountry] = useState('ID');
  const [destinationCountry, setDestinationCountry] = useState('US');
  const [estimatedWeight, setEstimatedWeight] = useState<string>('50');
  const [message, setMessage] = useState('');

  // Math Captcha Anti-Spam
  const [captchaNum1] = useState(7);
  const [captchaNum2] = useState(5);
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [captchaError, setCaptchaError] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submittedRefId, setSubmittedRefId] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Auto populate if booking or service was provided
  useEffect(() => {
    if (prefilledBooking) {
      setMessage(`[RFQ]
Route: ${prefilledBooking.origin} -> ${prefilledBooking.destination}
Cargo Weight: ${prefilledBooking.weight} kg
Courier: ${prefilledBooking.courierName}
Est. Cost: USD $${prefilledBooking.estimatedPriceUSD}`);
      setInquiryType('Permintaan Penawaran (RFQ)');
    } else if (prefilledService) {
      setMessage(`${prefilledService}`);
      setInquiryType('Permintaan Penawaran (RFQ)');
    }
  }, [prefilledBooking, prefilledService]);

  const labels = ui.contact;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setCaptchaError(false);
    setErrorMessage('');

    if (parseInt(captchaAnswer) !== captchaNum1 + captchaNum2) {
      setCaptchaError(true);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          companyName,
          inquiryType,
          message,
          originCountry,
          destinationCountry,
          estimatedWeight: Number(estimatedWeight) || 0
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitSuccess(true);
        setSubmittedRefId(data.inquiry.id);
        onInquirySubmitted?.(data.inquiry);

        // Track Meta Pixel Lead & Contact events
        trackMetaEvent('Lead', {
          content_name: inquiryType || 'Commercial RFQ Inquiry',
          content_category: 'B2B Inquiry',
          currency: 'USD',
          value: Number(estimatedWeight) || 0
        });
        trackMetaEvent('Contact', {
          content_name: 'Commercial Inquiry Form',
          contact_channel: 'Website Form'
        });

        setName('');
        setEmail('');
        setPhone('');
        setCompanyName('');
        setMessage('');
        setCaptchaAnswer('');
      } else {
        setErrorMessage(data.error || 'Terjadi kendala saat mengirim pesan.');
      }
    } catch (err) {
      setErrorMessage('Koneksi terganggu. Silakan hubungi hotline langsung.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="kontak" className="py-8 sm:py-12 bg-slate-50 text-slate-800 border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-[#009bb3] text-xs font-bold uppercase tracking-wider mb-2.5 shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#009bb3]" />
            <span>{labels.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight uppercase font-sans">
            {labels.title}
          </h2>
          <p className="mt-2 text-slate-600 text-xs sm:text-sm">
            {labels.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Direct Concierge & Security Guarantees */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 p-6 sm:p-7 rounded-3xl shadow-xs space-y-5">
              <h3 className="text-xl font-black text-slate-950 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#009bb3]" />
                <span>{labels.cardTitle}</span>
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {labels.cardDesc}
              </p>

              <div className="space-y-3.5 pt-2 text-sm">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <Phone className="w-4 h-4 text-[#009bb3] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs text-slate-500 block font-semibold">{labels.hotlineLabel}</span>
                    <strong className="text-slate-900 text-sm">{COMPANY_PROFILE.hotline}</strong>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <Mail className="w-4 h-4 text-[#009bb3] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs text-slate-500 block font-semibold">{labels.emailLabel}</span>
                    <strong className="text-slate-900 text-sm">{COMPANY_PROFILE.salesEmail}</strong>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <Clock className="w-4 h-4 text-[#009bb3] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs text-slate-500 block font-semibold">Service Level Agreement:</span>
                    <span className="text-xs text-emerald-700 font-bold block">{labels.slaLabel}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Guarantee Box */}
            <div className="bg-gradient-to-br from-teal-50/80 via-white to-teal-50/30 border border-teal-200 p-6 rounded-3xl shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#009bb3] font-bold text-sm">
                  <Lock className="w-4 h-4 text-[#009bb3]" />
                  <span>{labels.securityTitle}</span>
                </div>
                <button
                  onClick={onOpenSSLModal}
                  id="btn-open-ssl-info"
                  className="text-[11px] text-[#009bb3] underline font-semibold hover:text-[#519992] cursor-pointer"
                >
                  TLS 1.3 EV
                </button>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">
                {labels.securityDesc}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Contact & RFQ Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-xs">
            
            {submitSuccess ? (
              <div className="text-center py-10 space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-slate-950">
                  {labels.successTitle}
                </h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                  {labels.successDesc}
                </p>
                <div className="inline-block bg-teal-50 border border-teal-200 px-4 py-2 rounded-xl text-[#009bb3] font-mono font-bold text-sm">
                  {submittedRefId}
                </div>
                <p className="text-xs text-slate-500">
                  {labels.successContact}
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    id="btn-submit-another-inquiry"
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#009bb3] to-[#519992] hover:opacity-95 text-white font-bold text-xs cursor-pointer shadow-xs transition-all"
                  >
                    {labels.btnAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {errorMessage && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {labels.fullName}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Robert Tan / Hendra Wijaya"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      id="contact-input-name"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#009bb3] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {labels.emailField}
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. trade@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      id="contact-input-email"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#009bb3] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {labels.phoneField}
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +65 9123 4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      id="contact-input-phone"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#009bb3] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {labels.companyField}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Global Foods Trading Ltd"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      id="contact-input-company"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#009bb3] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Inquiry Type */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {labels.inquiryTypeLabel}
                  </label>
                  <select
                    value={inquiryType}
                    onChange={(e: any) => setInquiryType(e.target.value)}
                    id="contact-select-type"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#009bb3] focus:bg-white focus:outline-none transition-colors"
                  >
                    {labels.inquiryOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Trade Lane (Origin - Destination - Weight) */}
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">{labels.originLabel}</label>
                    <select
                      value={originCountry}
                      onChange={(e) => setOriginCountry(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800"
                    >
                      {GLOBAL_COUNTRIES.map((c) => (
                        <option key={c.code} value={c.code}>{c.flag} {c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">{labels.destLabel}</label>
                    <select
                      value={destinationCountry}
                      onChange={(e) => setDestinationCountry(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800"
                    >
                      {GLOBAL_COUNTRIES.map((c) => (
                        <option key={c.code} value={c.code}>{c.flag} {c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">{labels.weightLabel}</label>
                    <input
                      type="text"
                      placeholder="e.g. 500 kg / 1 FCL"
                      value={estimatedWeight}
                      onChange={(e) => setEstimatedWeight(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800"
                    />
                  </div>
                </div>

                {/* Message Box */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {labels.messageLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={labels.messagePlaceholder}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    id="contact-input-message"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#009bb3] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                {/* Anti-spam validation */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <span className="font-bold text-[#009bb3]">{labels.antiSpam}</span>
                    <span>{captchaNum1} + {captchaNum2} = ?</span>
                    <input
                      type="number"
                      required
                      placeholder="?"
                      value={captchaAnswer}
                      onChange={(e) => setCaptchaAnswer(e.target.value)}
                      id="contact-captcha-input"
                      className="w-16 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs text-center text-slate-900 focus:border-[#009bb3] focus:outline-none font-bold"
                    />
                    {captchaError && (
                      <span className="text-rose-600 text-xs font-medium">{labels.wrongAnswer}</span>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    id="btn-submit-contact-form"
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#009bb3] to-[#519992] hover:opacity-95 text-white font-black px-7 py-3 rounded-full text-sm shadow-md shadow-teal-500/25 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? labels.btnSubmitting : labels.btnSubmit}</span>
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
