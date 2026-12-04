import { useState } from 'react';
import {
  Building2,
  ShieldCheck,
  Award,
  CheckCircle2,
  ArrowRight,
  Handshake,
  Ship,
  Plane,
  Warehouse,
  FileCheck,
  Truck,
  Linkedin,
  Eye,
  Target,
  X
} from 'lucide-react';
import {
  STRATEGIC_PARTNERS,
  SERVICES_LIST,
  LEADERSHIP_TEAM,
  CERTIFICATIONS,
  OFFICIAL_COMPLIANCE_DOCUMENTS
} from '../../data/initialData';
import { ServiceItem } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';
import { getLocalizedPartner, getLocalizedService } from '../../utils/localizedData';

interface AboutPageProps {
  onRequestQuote: () => void;
  onNavigateHome: () => void;
  onNavigateProducts: () => void;
}

export default function AboutPage({
  onRequestQuote,
  onNavigateHome,
  onNavigateProducts
}: AboutPageProps) {
  const { currentLang, ui } = useTranslation();
  const a = ui.aboutPage;

  const [activeTab, setActiveTab] = useState<'profile' | 'services' | 'leadership' | 'certifications'>('profile');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const iconMap: Record<string, any> = {
    Ship,
    Plane,
    Warehouse,
    FileCheck,
    Truck,
    ShieldCheck
  };

  const localizedServices = SERVICES_LIST.map((s) => getLocalizedService(s, currentLang));
  const localizedPartners = STRATEGIC_PARTNERS.map((p) => getLocalizedPartner(p, currentLang));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-24 pb-20">
      {/* Top Breadcrumb & Corporate Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium" aria-label="Breadcrumb">
            <button type="button" onClick={onNavigateHome} className="hover:text-[#009bb3] transition-colors cursor-pointer">
              {ui.common.home}
            </button>
            <span>/</span>
            <span className="text-slate-900 font-semibold">{a.breadcrumb}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200 text-[#009bb3] text-xs font-bold uppercase tracking-wider mb-3">
              <Building2 className="w-3.5 h-3.5" />
              <span>PT Samdura Bara Persada</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-serif-display">
              {a.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {a.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">

        {/* Navigation Tabs Container */}
        <div id="about-tabs-container" className="flex justify-center">
          <div className="inline-flex p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm flex-wrap gap-1 justify-center max-w-full">
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              id="tab-btn-profile"
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-gradient-to-r from-[#009bb3] to-[#519992] text-white shadow-md shadow-teal-500/20'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {a.tabs.profile}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('services')}
              id="tab-btn-services"
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'services'
                  ? 'bg-gradient-to-r from-[#009bb3] to-[#519992] text-white shadow-md shadow-teal-500/20'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {a.tabs.services}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('leadership')}
              id="tab-btn-leadership"
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'leadership'
                  ? 'bg-gradient-to-r from-[#009bb3] to-[#519992] text-white shadow-md shadow-teal-500/20'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {a.tabs.leadership}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('certifications')}
              id="tab-btn-certifications"
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'certifications'
                  ? 'bg-gradient-to-r from-[#009bb3] to-[#519992] text-white shadow-md shadow-teal-500/20'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {a.tabs.certifications}
            </button>
          </div>
        </div>

        {/* TAB 1: CORPORATE PROFILE */}
        {activeTab === 'profile' && (
          <div className="space-y-10 animate-fadeIn">
            <div className="bg-white border border-slate-200 rounded-3xl p-8 lg:p-10 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="text-[#009bb3] font-bold tracking-widest text-xs uppercase">
                    {a.sinceBadge}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
                    {a.storyTitle}
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    {a.storyP1}
                  </p>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    {a.storyP2}
                  </p>
                </div>
                <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
                  <img
                    src="/images/products/exp-teri-nasi-1.png"
                    alt={a.hubCaption}
                    referrerPolicy="no-referrer"
                    className="w-full h-72 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex items-end p-4">
                    <div className="text-xs text-white font-semibold">
                      {a.hubCaption}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Vision & Mission */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#009bb3] flex items-center justify-center mb-4">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-3">{a.visionTitle}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {a.visionDesc}
                </p>
              </div>

              <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#009bb3] flex items-center justify-center mb-4">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-3">{a.missionTitle}</h3>
                <ul className="text-slate-600 space-y-2.5 text-sm">
                  {a.missionItems.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#009bb3] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Corporate Registered Identity Grid */}
            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6">{a.legalGridTitle}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
                {a.legalCards.map((card, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">{card.label}</span>
                    <span className={`font-bold text-sm block mt-1 ${idx === 3 ? 'text-emerald-700' : 'text-slate-900'}`}>
                      {card.title}
                    </span>
                    <span className="text-slate-500 mt-1 block">{card.sub}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SERVICES & CAPABILITIES */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {localizedServices.map((service) => {
              const Icon = iconMap[service.icon] || Ship;
              return (
                <div
                  key={service.id}
                  id={`service-card-${service.id}`}
                  className="bg-white border border-slate-200 hover:border-[#009bb3] rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group hover:-translate-y-1"
                >
                  <div className="relative h-48 overflow-hidden bg-slate-100">
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md border border-slate-200 text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                      {service.category}
                    </span>
                    <div className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-gradient-to-r from-[#009bb3] to-[#519992] text-white flex items-center justify-center font-bold shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-black text-slate-900 group-hover:text-[#009bb3] transition-colors mb-2 line-clamp-1">
                        {service.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
                        {service.summary}
                      </p>

                      <div className="grid grid-cols-2 gap-2 mb-4 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        {service.metrics.map((m, i) => (
                          <div key={i} className="text-center">
                            <span className="text-[11px] text-slate-500 block">{m.label}</span>
                            <span className="text-xs font-black text-[#009bb3]">{m.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setSelectedService(service)}
                        id={`btn-detail-${service.id}`}
                        className="text-xs font-bold text-[#009bb3] hover:text-teal-700 inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>{a.learnSpecs}</span>
                        <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </button>
                      <button
                        type="button"
                        onClick={onRequestQuote}
                        id={`btn-quote-${service.id}`}
                        className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-[#009bb3] hover:text-white text-slate-700 transition-all cursor-pointer"
                      >
                        {a.getQuote}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 3: EXECUTIVE TEAM */}
        {activeTab === 'leadership' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fadeIn">
            {LEADERSHIP_TEAM.map((leader) => (
              <div
                key={leader.id}
                id={`leader-card-${leader.id}`}
                className="bg-white border border-slate-200 hover:border-[#009bb3] rounded-3xl overflow-hidden shadow-sm hover:shadow-md p-6 flex flex-col items-center text-center group transition-all"
              >
                <div className="w-28 h-28 rounded-full overflow-hidden mb-4 border-2 border-teal-200 group-hover:border-[#009bb3] group-hover:scale-105 transition-all shadow-md">
                  <img
                    src={leader.imageUrl}
                    alt={leader.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-base font-black text-slate-900 group-hover:text-[#009bb3] transition-colors">
                  {leader.name}
                </h3>
                <span className="text-xs font-bold text-[#519992] mb-3 block">
                  {leader.role}
                </span>
                <p className="text-xs text-slate-600 leading-relaxed mb-4 flex-1">
                  {leader.bio}
                </p>
                <a
                  href={leader.linkedin || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 transition-colors bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-600" />
                  <span>LinkedIn</span>
                </a>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: ACCREDITATION & COMPLIANCE */}
        {activeTab === 'certifications' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-300 flex items-center justify-center">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white">Nomor Induk Berusaha (NIB)</h3>
                    <p className="text-[11px] text-slate-400">{a.nibSubtitle}</p>
                  </div>
                </div>
                <p className="text-2xl font-black tracking-[0.12em] text-teal-300 font-mono">{OFFICIAL_COMPLIANCE_DOCUMENTS.nib}</p>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white">Sertifikat P-IRT</h3>
                    <p className="text-[11px] text-slate-400">{a.pirtSubtitle}</p>
                  </div>
                </div>
                <p className="text-2xl font-black tracking-[0.12em] text-amber-300 font-mono">{OFFICIAL_COMPLIANCE_DOCUMENTS.pirt}</p>
              </div>
            </div>

            {/* HS Code Reference Table */}
            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
              <div className="p-6 border-b border-slate-200">
                <h3 className="text-lg font-black text-slate-950">{a.hsTableTitle}</h3>
                <p className="mt-1 text-xs text-slate-500">{a.hsTableDesc}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-xs">
                  <thead className="bg-slate-950 text-white">
                    <tr>
                      <th className="px-5 py-3 font-bold">{a.colCountry}</th>
                      <th className="px-5 py-3 font-bold">{a.colHs}</th>
                      <th className="px-5 py-3 font-bold">{a.colDesc}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {OFFICIAL_COMPLIANCE_DOCUMENTS.hsCodes.map((item) => (
                      <tr key={item.country} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                        <td className="px-5 py-3 font-bold text-slate-800">{item.flag} {item.country}</td>
                        <td className="px-5 py-3 font-mono font-bold text-[#009bb3]">{item.code}</td>
                        <td className="px-5 py-3 text-slate-600">{item.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Certification Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CERTIFICATIONS.map((cert, index) => (
                <div
                  key={index}
                  className="bg-white border border-slate-200 p-6 rounded-3xl flex items-start gap-4 hover:border-[#009bb3] transition-all shadow-sm hover:shadow-md"
                >
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#009bb3] flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-black text-slate-900 mb-1">{cert.name}</h4>
                    <p className="text-xs font-bold text-[#519992] mb-2">{a.issuerPrefix} {cert.issuer}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{cert.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Strategic Ecosystem Partners */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
          <div className="max-w-2xl mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 text-[#009bb3] text-xs font-bold uppercase tracking-wider mb-2">
              <Handshake className="w-3.5 h-3.5" />
              <span>{a.partnersBadge}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-serif-display">
              {a.partnersTitle}
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              {a.partnersDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {localizedPartners.map((partner) => (
              <div key={partner.id} className="p-5 rounded-2xl border border-slate-200 bg-slate-50 flex items-start gap-4 hover:border-[#009bb3] transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 p-1.5 flex items-center justify-center shrink-0 shadow-2xs overflow-hidden">
                  {partner.logoUrl ? (
                    <img
                      src={partner.logoUrl}
                      alt={partner.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <span className="text-slate-900 font-bold text-xs font-mono">{partner.initials}</span>
                  )}
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#009bb3] uppercase tracking-wider">{partner.category}</span>
                  <h4 className="text-sm font-bold text-slate-900">{partner.name}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{partner.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-black font-serif-display">
              {a.ctaTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-xl">
              {a.ctaDesc}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={onRequestQuote}
              className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#009bb3] to-[#519992] text-white font-bold text-xs sm:text-sm transition shadow-lg hover:opacity-95 cursor-pointer"
            >
              {a.ctaQuote}
            </button>
            <button
              type="button"
              onClick={onNavigateProducts}
              className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition cursor-pointer"
            >
              {a.ctaCatalog}
            </button>
          </div>
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative">
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-teal-50 text-[#009bb3] text-xs font-bold border border-teal-200">
                {selectedService.category}
              </span>
            </div>

            <h3 className="text-2xl font-black text-slate-950 mb-3">
              {selectedService.title}
            </h3>

            <div className="rounded-2xl overflow-hidden h-52 mb-6 border border-slate-200">
              <img
                src={selectedService.imageUrl}
                alt={selectedService.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              {selectedService.description}
            </p>

            <h4 className="text-xs font-extrabold text-[#009bb3] uppercase tracking-wider mb-3">
              {a.modalFeatures}
            </h4>
            <ul className="space-y-2.5 mb-6">
              {selectedService.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#009bb3] mt-0.5 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-slate-150 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer"
              >
                {a.closeModal}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedService(null);
                  onRequestQuote();
                }}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#009bb3] to-[#519992] text-white font-bold text-sm shadow-md hover:opacity-95 cursor-pointer"
              >
                {a.inquireSpec}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
