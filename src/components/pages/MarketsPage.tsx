import {
  Globe2,
  Ship,
  CheckCircle2,
  Compass
} from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

interface MarketsPageProps {
  onRequestQuote: () => void;
  onNavigateHome: () => void;
}

export default function MarketsPage({ onRequestQuote, onNavigateHome }: MarketsPageProps) {
  const { ui } = useTranslation();
  const mp = ui.marketsPage;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-24 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium" aria-label="Breadcrumb">
            <button type="button" onClick={onNavigateHome} className="hover:text-[#009bb3] transition-colors cursor-pointer">
              {ui.common.home}
            </button>
            <span>/</span>
            <span className="text-slate-900 font-semibold">{mp.breadcrumb}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-[#009bb3] text-xs font-bold uppercase tracking-wider mb-3">
              <Globe2 className="w-3.5 h-3.5" />
              <span>{mp.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-serif-display">
              {mp.title}
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {mp.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Regional Market Breakdown */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mp.regions.map((reg, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:border-[#009bb3] transition flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#009bb3] uppercase tracking-wider mb-2">
                  <Compass className="w-4 h-4 text-[#009bb3]" />
                  <span>{mp.corridorPrefix}{idx + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-serif-display leading-snug">{reg.region}</h3>

                <div className="mt-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">{mp.portsLabel}</span>
                  <p className="text-xs font-semibold text-slate-800 mt-0.5">{reg.destinations.join(' • ')}</p>
                </div>

                <div className="mt-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">{mp.topCommoditiesLabel}</span>
                  <p className="text-xs text-[#009bb3] font-semibold mt-0.5">{reg.commodities}</p>
                </div>

                <p className="text-xs text-slate-600 mt-3 leading-relaxed border-t border-slate-100 pt-3">
                  {reg.desc}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700">
                <span className="flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {mp.compliantLabel}
                </span>
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="text-[#009bb3] hover:underline flex items-center gap-1 font-bold cursor-pointer"
                >
                  {mp.inquireFreight}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Departure Hubs */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          <div className="max-w-2xl mb-6">
            <h3 className="text-xl font-bold text-slate-900 font-serif-display">
              {mp.hubsTitle}
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              {mp.hubsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mp.departurePorts.map((dp, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <Ship className="w-4 h-4 text-[#009bb3]" />
                  <span>{dp.port}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{dp.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-black font-serif-display">{mp.ctaTitle}</h3>
            <p className="text-xs text-slate-300 mt-1">{mp.ctaDesc}</p>
          </div>
          <button
            type="button"
            onClick={onRequestQuote}
            className="px-6 py-3 rounded-xl bg-[#009bb3] hover:bg-[#0d8a9e] text-white font-bold text-xs transition shrink-0 shadow-lg shadow-[#009bb3]/30 cursor-pointer"
          >
            {mp.ctaBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
