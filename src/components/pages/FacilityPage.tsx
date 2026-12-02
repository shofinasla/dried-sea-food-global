import { Building2, MapPin, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { GalleryItem } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';
import { getLocalizedGalleryItem } from '../../utils/localizedData';
import { getCategoryLabel } from '../../i18n/categoryLabels';

interface FacilityPageProps {
  items?: GalleryItem[];
  loading?: boolean;
  onRequestQuote: () => void;
  onNavigateHome: () => void;
}

export default function FacilityPage({
  items = [],
  loading = false,
  onRequestQuote,
  onNavigateHome
}: FacilityPageProps) {
  const { currentLang } = useTranslation();
  const facilities = (items || []).map((item) => getLocalizedGalleryItem(item, currentLang));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-24 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium" aria-label="Breadcrumb">
            <button onClick={onNavigateHome} className="hover:text-[#009bb3] transition-colors">
              Home
            </button>
            <span>/</span>
            <span className="text-slate-900 font-semibold">Processing Facility</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-[#009bb3] text-xs font-bold uppercase tracking-wider mb-3">
              <Building2 className="w-3.5 h-3.5" />
              <span>Muara Baru &amp; Marunda Operations</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-serif-display">
              Hygienic Processing Facilities
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Take an inside look at our integrated production facilities at Kawasan Industri Maritim Muara Baru, Jakarta Utara. Built to exceed HACCP Grade A standards and accommodate high-volume international export contracts.
            </p>
          </div>
        </div>
      </div>

      {/* Facility Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-xs text-slate-500">
            Memuat dokumentasi fasilitas dari database...
          </div>
        ) : facilities.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <ImageIcon className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900">Belum ada dokumentasi fasilitas terpublikasi</h3>
            <p className="text-xs text-slate-500 mt-1">
              Tambahkan atau publikasikan foto dokumentasi melalui Admin Control Panel → Galeri Fasilitas.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((fac, idx) => (
              <div
                key={fac.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:border-[#009bb3] hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden relative">
                    <img
                      src={fac.imageUrl}
                      alt={fac.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm border border-slate-200 text-[#009bb3] text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                      {getCategoryLabel('gallery', fac.category, currentLang).toUpperCase()}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-1.5 text-xs text-[#009bb3] font-semibold mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{fac.location}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">{fac.title}</h3>
                    <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">{fac.description}</p>
                  </div>
                </div>

                <div className="p-6 pt-3 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1 text-emerald-700 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    HACCP Monitored
                  </span>
                  <span className="text-slate-500 font-mono text-[11px]">Area #{idx + 1}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Audit Invitation Banner */}
        <div className="mt-16 bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-black font-serif-display">Planning a Factory Audit or Site Visit?</h3>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              We welcome international buyers, trade attachés, and third-party inspection agencies (SGS, Bureau Veritas, Intertek) to tour our Muara Baru facilities.
            </p>
          </div>
          <button
            onClick={onRequestQuote}
            className="px-6 py-3 rounded-xl bg-[#009bb3] text-white font-bold text-xs hover:bg-[#0d8a9e] transition shrink-0 shadow-lg shadow-[#009bb3]/30"
          >
            Schedule Facility Audit / Inquiry
          </button>
        </div>
      </div>
    </div>
  );
}
