import { useState } from 'react';
import { 
  FileText, 
  Download, 
  X, 
  CheckCircle2, 
  BookOpen,
  Sparkles,
  ShieldCheck,
  Eye
} from 'lucide-react';
import { COMPANY_PROFILE } from '../data/initialData';
import { ExportCommodity } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import { generateOfficialCatalogPdf } from '../utils/generatePdfCatalog';
import { trackMetaEvent } from '../utils/analytics';

interface ExportCatalogModalProps {
  isOpen: boolean;
  products: ExportCommodity[];
  onClose: () => void;
  onSelectCommodityForQuote: (commodityName: string) => void;
}

export default function ExportCatalogModal({
  isOpen,
  products: _products,
  onClose,
  onSelectCommodityForQuote: _onSelectCommodityForQuote
}: ExportCatalogModalProps) {
  const { ui } = useTranslation();
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloading, setDownloading] = useState(false);

  if (!isOpen) return null;

  const handleDownloadCatalog = async () => {
    try {
      setDownloading(true);

      // Track download in analytics API & Meta Pixel
      trackMetaEvent('Contact', {
        content_name: 'Download PDF Catalog - DSG',
        content_category: 'B2B Catalog',
        contact_channel: 'Catalog Download'
      });

      fetch('/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'download_catalog_pdf',
          label: 'Official Product Catalog PDF 16-Page (DSG Dried Seafood Global)',
          path: window.location.pathname
        })
      }).catch(() => {});

      // Check if user has uploaded a custom static PDF in the public folder (e.g. /catalog.pdf)
      try {
        const checkStaticPdf = await fetch('/catalog.pdf', { method: 'HEAD' });
        if (checkStaticPdf.ok) {
          const link = document.createElement('a');
          link.href = '/catalog.pdf';
          link.download = 'Catalog-Produk-DSG-Dried-Seafood-Global.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          setDownloading(false);
          setDownloadSuccess(true);
          setTimeout(() => setDownloadSuccess(false), 6000);
          return;
        }
      } catch (staticErr) {
        // Continue to generator fallback if static PDF is not found
      }

      // Generate fallback PDF
      const pdfBlob = await generateOfficialCatalogPdf();
      const url = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Catalog-Produk-DSG-Dried-Seafood-Global.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setDownloading(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 6000);
    } catch (err) {
      console.error('Error generating PDF catalog:', err);
      setDownloading(false);
    }
  };

  const handlePreviewCatalog = () => {
    trackMetaEvent('ViewContent', {
      content_name: 'Preview PDF Catalog - DSG',
      content_category: 'B2B Catalog',
      content_type: 'catalog_pdf'
    });
    window.open('/catalog.pdf', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative text-slate-800">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 text-[#009bb3] flex items-center justify-center shadow-xs">
            <BookOpen className="w-6 h-6 text-[#009bb3]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-black text-slate-900">
                {ui.modals.catalogTitle}
              </h3>
              <span className="text-[10px] font-black px-2 py-0.5 rounded bg-teal-50 text-[#009bb3] border border-teal-200">
                {ui.modals.catalogBadge}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              DRIED SEAFOOD GLOBAL (DSG) • {COMPANY_PROFILE.legalName}
            </p>
          </div>
        </div>

        {/* Catalog Content Overview */}
        <div className="space-y-5 text-xs text-slate-600">
          
          {/* Summary Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold text-[#009bb3] uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#009bb3]" />
              <span>{ui.modals.catalogUpdated}</span>
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#009bb3] shrink-0" />
                <span className="font-semibold">Dried Anchovy & Chirimen (Natural & Salt Dried)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#009bb3] shrink-0" />
                <span className="font-semibold">Dried Mackerel (Whole, Salt & Natural 7–15 cm)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#009bb3] shrink-0" />
                <span className="font-semibold">Dried Ponyfish (Natural, Salt & Whole 4–8 cm)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#009bb3] shrink-0" />
                <span className="font-semibold">Dried Fish (Moustached Thryssa, Sardine & Herring)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#009bb3] shrink-0" />
                <span className="font-semibold">Dried Seafood (Fish Maw, Sea Cucumber & Shark Fins)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#009bb3] shrink-0" />
                <span className="font-semibold">Dried Squid (Large, Small & Baby Squid 4–15 cm)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#009bb3] shrink-0" />
                <span className="font-semibold">Smoked Fish (African Catfish, Barracuda & Stingray)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#009bb3] shrink-0" />
                <span className="font-semibold">Ready to Eat (Sambal Teri Balado & Chirimen Original)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#009bb3] shrink-0" />
                <span className="font-semibold">Legal Documents & HS Codes (ID, JP, SA, AE, SG, MY)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#009bb3] shrink-0" />
                <span className="font-semibold">Order MOQ, FOB/CIF Incoterms & Lead Time</span>
              </div>
            </div>
          </div>

          {/* Download & Preview Action Box */}
          {downloadSuccess ? (
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-teal-800 text-center space-y-2 animate-fadeIn">
              <CheckCircle2 className="w-6 h-6 text-[#009bb3] mx-auto" />
              <p className="font-bold text-xs sm:text-sm">
                {ui.modals.catalogDownloadedTitle}
              </p>
              <p className="text-[11px] text-slate-600">
                {ui.modals.catalogDownloadedDesc}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handlePreviewCatalog}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-teal-300 text-[#009bb3] hover:bg-teal-50 text-xs font-bold transition-all shadow-2xs cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{ui.modals.openBrowser}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4.5 rounded-2xl bg-gradient-to-r from-teal-50/70 via-cyan-50/40 to-slate-50 border border-teal-200 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-white border border-teal-200 text-[#009bb3] shadow-2xs">
                  <FileText className="w-7 h-7 text-[#009bb3]" />
                </div>
                <div>
                  <span className="font-bold text-slate-900 block text-xs sm:text-sm">
                    {ui.modals.downloadHeading}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {ui.modals.downloadFormat}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handlePreviewCatalog}
                  className="px-4 py-3 rounded-full bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer active:scale-95"
                  title={ui.modals.previewPdf}
                >
                  <Eye className="w-4 h-4 text-slate-600" />
                  <span>{ui.modals.previewPdf}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCatalog}
                  disabled={downloading}
                  id="btn-download-catalog-file"
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#009bb3] to-[#519992] hover:opacity-95 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer disabled:opacity-50 active:scale-95"
                >
                  <Download className="w-4 h-4" />
                  <span>{downloading ? ui.modals.preparingPdf : ui.modals.downloadCatalog}</span>
                </button>
              </div>
            </div>
          )}

          {/* Security and Legal Notice */}
          <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500">
            <ShieldCheck className="w-4 h-4 text-[#009bb3] shrink-0" />
            <span>{ui.modals.verifiedNotice}</span>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500">
          <span>Desk: <strong className="text-slate-800">{COMPANY_PROFILE.salesEmail}</strong></span>
          <button
            onClick={onClose}
            id="btn-close-catalog-footer"
            className="px-5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
          >
            {ui.common.close}
          </button>
        </div>

      </div>
    </div>
  );
}
