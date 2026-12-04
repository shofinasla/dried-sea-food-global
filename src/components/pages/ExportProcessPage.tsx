import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  Anchor,
  Clock,
  FileCheck2,
  Package,
  Truck,
  Award,
  Layers
} from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

interface ExportProcessPageProps {
  onRequestQuote: () => void;
  onRequestSample: () => void;
  onNavigateHome: () => void;
  onNavigateProducts?: () => void;
}

export default function ExportProcessPage({
  onRequestQuote,
  onRequestSample,
  onNavigateHome
}: ExportProcessPageProps) {
  const { ui } = useTranslation();
  const ep = ui.exportPage;

  const stepIcons = [
    FileText,
    CheckCircle2,
    Layers,
    Package,
    Award,
    Clock,
    Package,
    Truck,
    FileCheck2
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-24 pb-20">
      {/* Header Banner */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium" aria-label="Breadcrumb">
            <button type="button" onClick={onNavigateHome} className="hover:text-[#009bb3] transition-colors cursor-pointer">
              {ui.common.home}
            </button>
            <span>/</span>
            <span className="text-slate-900 font-semibold">{ep.breadcrumb}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-[#009bb3] text-xs font-bold uppercase tracking-wider mb-3">
              <Anchor className="w-3.5 h-3.5" />
              <span>{ep.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-serif-display">
              {ep.title}
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {ep.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* 9-Step Process Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl font-black text-slate-900 font-serif-display">
            {ep.journeyTitle}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {ep.journeySubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ep.steps.map((step, idx) => {
            const Icon = stepIcons[idx % stepIcons.length];
            return (
              <div
                key={step.num}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:border-[#009bb3] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-[#009bb3] font-mono">{step.num}</span>
                    <div className="w-9 h-9 rounded-xl bg-cyan-50 flex items-center justify-center text-[#009bb3]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-700">{ep.timelineLabel}</span>
                  <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-800 font-medium">{step.duration}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Export Documentation Suite */}
        <div className="mt-16 bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm">
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{ep.docsBadge}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-serif-display">
              {ep.docsTitle}
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              {ep.docsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ep.documents.map((doc, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <FileCheck2 className="w-4 h-4 text-[#009bb3] shrink-0" />
                  <span>{doc.name}</span>
                </div>
                <div className="text-[11px] font-semibold text-cyan-800">{doc.authority}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{doc.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Global Port Connections Banner */}
        <div className="mt-12 bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <h3 className="text-2xl font-black font-serif-display tracking-tight">
              {ep.ctaTitle}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {ep.ctaDesc}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch gap-3 shrink-0">
            <button
              type="button"
              onClick={onRequestQuote}
              className="px-6 py-3 rounded-xl bg-[#009bb3] text-white font-bold text-xs hover:bg-[#0d8a9e] transition shadow-lg shadow-[#009bb3]/30 cursor-pointer"
            >
              {ep.ctaQuote}
            </button>
            <button
              type="button"
              onClick={onRequestSample}
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition cursor-pointer"
            >
              {ep.ctaSample}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
