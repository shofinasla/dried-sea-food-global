import {
  ShieldCheck,
  FileCheck2,
  Sun,
  Microscope,
  Sparkles,
  Droplets
} from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

interface QualityPageProps {
  onRequestQuote: () => void;
  onRequestSample: () => void;
  onNavigateHome: () => void;
}

export default function QualityPage({
  onRequestQuote,
  onRequestSample,
  onNavigateHome
}: QualityPageProps) {
  const { ui } = useTranslation();
  const qp = ui.qualityPage;

  const pillarIcons = [Droplets, Sun, Sparkles, Microscope, ShieldCheck, FileCheck2];
  const cardImages = [
    { src: '/images/gallery/lab-testing-formalin.png', alt: 'Formalin and chemical testing laboratory' },
    { src: '/images/gallery/solar-dome-dryer.png', alt: 'Solar dome drying facility' },
    { src: '/images/gallery/inspeksi-karantina-bkipm.png', alt: 'BKIPM quarantine inspection' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-24 pb-20">
      {/* Hero Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium" aria-label="Breadcrumb">
            <button type="button" onClick={onNavigateHome} className="hover:text-[#009bb3] transition-colors cursor-pointer">
              {ui.common.home}
            </button>
            <span>/</span>
            <span className="text-slate-900 font-semibold">{qp.breadcrumb}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{qp.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-serif-display">
              {qp.title}
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {qp.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* 6 Pillars of Quality Assurance */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {qp.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx % pillarIcons.length];
            return (
              <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:border-[#009bb3] transition">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 flex items-center justify-center text-[#009bb3] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 leading-snug">{pillar.title}</h3>
                <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Real Lab & Hygiene Visual Cards */}
        <div className="mt-16 bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl font-black text-slate-900 font-serif-display">
              {qp.verifiedTitle}
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              {qp.verifiedSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {qp.labCards.map((card, idx) => (
              <div key={idx} className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <div className="aspect-[4/3] bg-slate-200 overflow-hidden">
                  <img
                    src={cardImages[idx % cardImages.length].src}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-sm text-slate-900">{card.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Footer */}
        <div className="mt-12 bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-black font-serif-display">{qp.ctaTitle}</h3>
            <p className="text-xs text-slate-300 mt-1">{qp.ctaDesc}</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <button
              type="button"
              onClick={onRequestSample}
              className="px-6 py-3 rounded-xl bg-[#009bb3] hover:bg-[#0d8a9e] text-white font-bold text-xs transition shadow-md cursor-pointer"
            >
              {qp.ctaSample}
            </button>
            <button
              type="button"
              onClick={onRequestQuote}
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition cursor-pointer"
            >
              {qp.ctaQuote}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
