import { useState, useEffect } from 'react';
import {
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Package,
  Globe2,
  CheckCircle2,
  FileCheck2,
  MessageSquare,
  ChevronRight,
  HelpCircle,
  Award,
  Warehouse,
  Fish
} from 'lucide-react';
import { ExportCommodity, ProductCategory } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';
import { getCategoryLabel } from '../../i18n/categoryLabels';
import { getLocalizedCommodity, getLocalizedProductCategory } from '../../utils/localizedData';
import { trackMetaEvent } from '../../utils/analytics';

interface ProductDetailPageProps {
  product: ExportCommodity;
  allProducts: ExportCommodity[];
  categories?: ProductCategory[];
  onSelectCategorySlug?: (slug: string) => void;
  onSelectProduct: (p: ExportCommodity) => void;
  onRequestQuote: (productName: string) => void;
  onRequestSample: (productName: string) => void;
  onNavigateProducts: () => void;
  onNavigateHome: () => void;
}

export default function ProductDetailPage({
  product,
  allProducts,
  categories = [],
  onSelectCategorySlug,
  onSelectProduct,
  onRequestQuote,
  onRequestSample,
  onNavigateProducts,
  onNavigateHome
}: ProductDetailPageProps) {
  const { currentLang, ui } = useTranslation();
  const localizedProduct = getLocalizedCommodity(product, currentLang);
  const localizedAllProducts = allProducts.map((p) => getLocalizedCommodity(p, currentLang));

  const rawImages = [
    localizedProduct.imageUrl,
    ...(Array.isArray(localizedProduct.galleryImages) ? localizedProduct.galleryImages : [])
  ]
    .map((u) => (typeof u === 'string' ? u.trim() : ''))
    .filter(Boolean);
  const images = Array.from(new Set(rawImages));
  if (images.length === 0) {
    images.push('/images/products/exp-teri-nasi-1.png');
  }

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<'specs' | 'packaging' | 'compliance' | 'faq'>('specs');

  useEffect(() => {
    setActiveImageIndex(0);
    setFailedImages({});
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (localizedProduct) {
      trackMetaEvent('ViewContent', {
        content_name: localizedProduct.name,
        content_category: localizedProduct.category,
        content_ids: [localizedProduct.id],
        content_type: 'product',
        value: localizedProduct.priceUSDPerKg || localizedProduct.price || 0,
        currency: 'USD'
      });
    }
  }, [product.id]);

  const relatedProducts = localizedAllProducts
    .filter((p) => p.id !== localizedProduct.id)
    .slice(0, 3);

  const d = ui.productDetail;
  const matchedDbCategory = categories.find(
    (cat) => cat.id === localizedProduct.categoryId || cat.name.toLowerCase() === localizedProduct.category.trim().toLowerCase()
  );
  const categoryLabel = matchedDbCategory
    ? getLocalizedProductCategory(matchedDbCategory, currentLang).name
    : getCategoryLabel('product', localizedProduct.category, currentLang);
  const productFaqs = d.faqs(localizedProduct.name);

  const whatsappMessage = encodeURIComponent(
    `Hello Dried Seafood Global Export Desk, I would like to inquire about specifications, pricing, and availability for: ${localizedProduct.name} (HS Code: ${localizedProduct.hsCode || '0305'}).`
  );

  const certifications =
    localizedProduct.certifications && localizedProduct.certifications.length > 0
      ? localizedProduct.certifications
      : ['HACCP Grade A', 'Health Certificate BKIPM', 'SKP KKP RI', 'Halal BPJPH'];

  const activeImageSrc = images[activeImageIndex] || localizedProduct.imageUrl || '/images/products/exp-teri-nasi-1.png';
  const isActiveImageFailed = Boolean(failedImages[activeImageIndex]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-14">
      {/* Top Breadcrumb & Back Navigation */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <nav
            className="flex items-center gap-2 text-xs text-slate-500 font-medium overflow-x-auto whitespace-nowrap"
            aria-label="Breadcrumb"
          >
            <button type="button" onClick={onNavigateHome} className="hover:text-[#009bb3] transition-colors cursor-pointer">
              {ui.common.home}
            </button>
            <span aria-hidden="true">/</span>
            <button type="button" onClick={onNavigateProducts} className="hover:text-[#009bb3] transition-colors cursor-pointer">
              {ui.common.products}
            </button>
            <span aria-hidden="true">/</span>
            {matchedDbCategory && onSelectCategorySlug ? (
              <button
                type="button"
                onClick={() => onSelectCategorySlug(matchedDbCategory.slug)}
                className="hover:text-[#009bb3] transition-colors cursor-pointer"
              >
                {categoryLabel}
              </button>
            ) : (
              <span className="text-slate-500">{categoryLabel}</span>
            )}
            <span aria-hidden="true">/</span>
            <span className="text-slate-900 font-semibold truncate max-w-[220px] sm:max-w-md">
              {localizedProduct.name}
            </span>
          </nav>

          <button
            type="button"
            onClick={onNavigateProducts}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#009bb3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            <span>{ui.common.backToCatalog}</span>
          </button>
        </div>
      </div>

      {/* Main Product Hero Split */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Sticky Gallery + Permits & Destinations */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-3 shadow-xs">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
                {!isActiveImageFailed ? (
                  <img
                    src={activeImageSrc}
                    alt={localizedProduct.name}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [activeImageIndex]: true
                      }))
                    }
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-teal-50 text-slate-500 p-6 text-center">
                    <Fish className="w-10 h-10 text-[#009bb3] mb-2" />
                    <span className="text-xs font-semibold text-slate-700">{localizedProduct.name}</span>
                  </div>
                )}

                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/80 backdrop-blur-sm text-[11px] font-mono tabular-nums text-white">
                  {d.photoCount(activeImageIndex + 1, images.length)}
                </div>
              </div>

              {images.length > 1 && (
                <div className="mt-3 flex items-center gap-2.5 overflow-x-auto pb-1">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                        activeImageIndex === idx
                          ? 'border-[#009bb3] opacity-100'
                          : 'border-slate-200 hover:border-slate-300 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${localizedProduct.name} ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Certificates & Lab Permits */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-xs tracking-wide">
                <ShieldCheck className="w-4 h-4 text-[#009bb3] shrink-0" />
                <span>{d.certifications}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {certifications.map((cert, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-800 font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#009bb3] shrink-0" />
                    <span className="truncate">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Export Markets */}
            {localizedProduct.keyMarkets && localizedProduct.keyMarkets.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2.5">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-xs tracking-wide">
                  <Globe2 className="w-4 h-4 text-[#009bb3] shrink-0" />
                  <span>{d.destinations}</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-700 font-medium">
                  {localizedProduct.keyMarkets.map((market, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1.5">
                      {idx > 0 && (
                        <span className="text-slate-300" aria-hidden="true">
                          ·
                        </span>
                      )}
                      <span>{market}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Contiguous Product Spec Sheet & B2B Action Module */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
              {/* Unboxed Clean Metadata Header */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 font-medium">
                  {localizedProduct.hsCode && (
                    <>
                      <span className="font-mono tabular-nums font-semibold text-[#009bb3]">
                        HS Code: {localizedProduct.hsCode}
                      </span>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                    </>
                  )}
                  <span>{categoryLabel}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight font-serif-display leading-snug text-balance">
                  {localizedProduct.name}
                </h1>

                {localizedProduct.indonesianName && (
                  <p className="text-sm font-semibold text-[#519992]">{localizedProduct.indonesianName}</p>
                )}

                <p className="text-sm text-slate-600 leading-relaxed pt-1">{localizedProduct.description}</p>
              </div>

              {/* Clean Hairline Specification Sheet */}
              <div className="pt-2">
                <h2 className="text-xs font-bold text-slate-900 tracking-wide mb-3">{d.specSheetTitle}</h2>
                <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 bg-slate-50/70 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                    <span className="text-slate-500 font-medium">{d.origin}</span>
                    <span className="sm:col-span-2 text-slate-900 font-semibold">
                      {localizedProduct.origin || 'Indonesia'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                    <span className="text-slate-500 font-medium">{d.grade}</span>
                    <span className="sm:col-span-2 text-[#009bb3] font-bold">
                      {localizedProduct.specification?.grade || 'Export Grade A'}
                    </span>
                  </div>
                  {localizedProduct.specification?.moisture && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                      <span className="text-slate-500 font-medium">{d.moisture}</span>
                      <span className="sm:col-span-2 text-slate-800 tabular-nums">
                        {localizedProduct.specification.moisture}
                      </span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                    <span className="text-slate-500 font-medium">{d.packaging}</span>
                    <span className="sm:col-span-2 text-slate-800">
                      {localizedProduct.specification?.packaging || localizedProduct.packaging || 'Master Carton 10 Kg'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                    <span className="text-slate-500 font-medium">{d.moq}</span>
                    <span className="sm:col-span-2 text-[#519992] font-bold tabular-nums">
                      {localizedProduct.specification?.moq ||
                        (localizedProduct.moqKg ? `${localizedProduct.moqKg} Kg` : '500 Kg')}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                    <span className="text-slate-500 font-medium">{d.supplyCapacity}</span>
                    <span className="sm:col-span-2 text-slate-800 tabular-nums">
                      {localizedProduct.supplyCapacity || '25 MT / Month'}
                    </span>
                  </div>
                  {localizedProduct.specification?.shelfLife && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                      <span className="text-slate-500 font-medium">{d.shelfLife}</span>
                      <span className="sm:col-span-2 text-slate-800">{localizedProduct.specification.shelfLife}</span>
                    </div>
                  )}
                  {localizedProduct.specification?.colorTexture && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                      <span className="text-slate-500 font-medium">{d.characteristics}</span>
                      <span className="sm:col-span-2 text-slate-700">
                        {localizedProduct.specification.colorTexture}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Contiguous B2B Inquiry & Sample Action Module */}
              <div className="pt-5 border-t border-slate-200 space-y-4">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      trackMetaEvent('InitiateCheckout', {
                        content_name: localizedProduct.name,
                        content_category: localizedProduct.category,
                        content_ids: [localizedProduct.id],
                        content_type: 'product',
                        value: localizedProduct.priceUSDPerKg || localizedProduct.price || 0,
                        currency: 'USD'
                      });
                      onRequestQuote(localizedProduct.name);
                    }}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#009bb3] hover:bg-[#008399] text-white font-bold text-sm transition-colors shadow-xs whitespace-nowrap cursor-pointer"
                  >
                    <span>{d.requestQuote}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      trackMetaEvent('Contact', {
                        content_name: `Sample Request - ${localizedProduct.name}`,
                        contact_channel: 'Sample Request Button'
                      });
                      onRequestSample(localizedProduct.name);
                    }}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Package className="w-4 h-4 text-cyan-400" />
                    <span>{d.requestSample}</span>
                  </button>

                  <a
                    href={`https://wa.me/6288985582838?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackMetaEvent('Contact', {
                        content_name: `WhatsApp - ${localizedProduct.name}`,
                        contact_channel: 'WhatsApp'
                      });
                    }}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors whitespace-nowrap shrink-0"
                    title="Direct WhatsApp Export Desk"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{ui.common.whatsapp}</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{d.directPrice}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{d.freightSupport}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs: Full Specifications, Packaging, Quality, FAQ */}
        <div className="mt-10 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="flex border-b border-slate-200 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('specs')}
              className={`px-6 py-4 text-xs font-bold tracking-wide transition-colors border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'specs'
                  ? 'border-[#009bb3] text-[#009bb3] bg-cyan-50/40'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {d.tabSpecs}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('packaging')}
              className={`px-6 py-4 text-xs font-bold tracking-wide transition-colors border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'packaging'
                  ? 'border-[#009bb3] text-[#009bb3] bg-cyan-50/40'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {d.tabPackaging}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('compliance')}
              className={`px-6 py-4 text-xs font-bold tracking-wide transition-colors border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'compliance'
                  ? 'border-[#009bb3] text-[#009bb3] bg-cyan-50/40'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {d.tabCompliance}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('faq')}
              className={`px-6 py-4 text-xs font-bold tracking-wide transition-colors border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'faq'
                  ? 'border-[#009bb3] text-[#009bb3] bg-cyan-50/40'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {d.tabFaq}
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'specs' && (
              <div className="space-y-5">
                <h3 className="text-lg font-bold text-slate-900">{d.specSheetTitle}</h3>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <tbody className="divide-y divide-slate-200">
                      <tr className="bg-slate-50/80">
                        <td className="py-3 px-4 font-bold text-slate-700 w-1/3">{d.commercialName}</td>
                        <td className="py-3 px-4 text-slate-900">{localizedProduct.name}</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-slate-700">{d.localName}</td>
                        <td className="py-3 px-4 text-slate-900">{localizedProduct.indonesianName}</td>
                      </tr>
                      <tr className="bg-slate-50/80">
                        <td className="py-3 px-4 font-bold text-slate-700">{d.hsCodeLabel}</td>
                        <td className="py-3 px-4 font-mono tabular-nums font-bold text-slate-900">
                          {localizedProduct.hsCode || '-'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-slate-700">{d.origin}</td>
                        <td className="py-3 px-4 text-slate-900">{localizedProduct.origin || 'Indonesia'}</td>
                      </tr>
                      <tr className="bg-slate-50/80">
                        <td className="py-3 px-4 font-bold text-slate-700">{d.grade}</td>
                        <td className="py-3 px-4 text-slate-900">
                          {localizedProduct.specification?.grade || 'Super AAA Grade'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-slate-700">{d.moisture}</td>
                        <td className="py-3 px-4 text-slate-900 tabular-nums">
                          {localizedProduct.specification?.moisture || '10% - 12% Max'}
                        </td>
                      </tr>
                      <tr className="bg-slate-50/80">
                        <td className="py-3 px-4 font-bold text-slate-700">{d.characteristics}</td>
                        <td className="py-3 px-4 text-slate-900">
                          {localizedProduct.specification?.colorTexture || 'Natural hue, crisp texture, 0% chemicals'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-slate-700">{d.additivesLabel}</td>
                        <td className="py-3 px-4 text-emerald-700 font-bold">
                          {d.additivesValue}
                        </td>
                      </tr>
                      <tr className="bg-slate-50/80">
                        <td className="py-3 px-4 font-bold text-slate-700">{d.shelfLife}</td>
                        <td className="py-3 px-4 text-slate-900">
                          {localizedProduct.specification?.shelfLife || '12 Months in clean, dry ambient environment'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-slate-700">{d.supplyCapacity}</td>
                        <td className="py-3 px-4 text-slate-900 tabular-nums">
                          {localizedProduct.supplyCapacity || '80 Metric Tons / Month'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'packaging' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-900">{d.packagingTitle}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                      <Package className="w-4 h-4 text-[#009bb3]" />
                      <span>{d.retailTitle}</span>
                    </div>
                    <ul className="text-xs text-slate-600 space-y-2 list-disc list-inside">
                      {d.retailPoints.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                      <Warehouse className="w-4 h-4 text-[#009bb3]" />
                      <span>{d.masterTitle}</span>
                    </div>
                    <ul className="text-xs text-slate-600 space-y-2 list-disc list-inside">
                      {d.masterPoints.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-cyan-50/60 border border-cyan-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-cyan-950">
                    <Globe2 className="w-4 h-4 text-[#009bb3] shrink-0" />
                    <span>
                      {d.incotermsPrefix}{' '}
                      <strong>{d.incotermsValue}</strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRequestQuote(localizedProduct.name)}
                    className="font-bold text-[#009bb3] hover:underline whitespace-nowrap shrink-0 cursor-pointer text-left sm:text-right"
                  >
                    {d.requestQuote} &rarr;
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'compliance' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-900">{d.complianceTitle}</h3>
                <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                  {d.complianceDesc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {d.complianceCards.map((card, idx) => {
                    const Icon = idx === 0 ? Award : idx === 1 ? ShieldCheck : FileCheck2;
                    const colorClass = idx === 0 ? 'text-emerald-600' : idx === 1 ? 'text-[#009bb3]' : 'text-indigo-600';
                    return (
                      <div key={idx} className="p-4 rounded-xl border border-slate-200 text-center space-y-2">
                        <Icon className={`w-8 h-8 ${colorClass} mx-auto`} />
                        <h4 className="font-bold text-xs text-slate-900">{card.title}</h4>
                        <p className="text-[11px] text-slate-500">{card.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'faq' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900">{d.faqTitle}</h3>
                <div className="divide-y divide-slate-100">
                  {productFaqs.map((faq, idx) => (
                    <div key={idx} className="py-4 space-y-1.5">
                      <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                        <HelpCircle className="w-3.5 h-3.5 text-[#009bb3] shrink-0" />
                        <span>{faq.q}</span>
                      </h4>
                      <p className="text-xs text-slate-600 pl-5 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-14">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-serif-display">{d.relatedTitle}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{d.relatedSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={onNavigateProducts}
                className="text-xs font-bold text-[#009bb3] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{ui.common.viewAllProducts}</span>
                <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-6">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => onSelectProduct(rel)}
                  className="group min-w-0 bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-[#009bb3] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between hover:-translate-y-0.5"
                >
                  <div className="min-w-0">
                    <div className="aspect-square sm:aspect-[16/10] bg-slate-100 overflow-hidden">
                      <img
                        src={rel.imageUrl || '/images/products/exp-teri-nasi-1.png'}
                        alt={rel.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-2.5 sm:p-4">
                      <div className="text-[10px] sm:text-[11px] font-semibold text-[#009bb3] truncate">
                        {getCategoryLabel('product', rel.category, currentLang)}
                      </div>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-[#009bb3] transition-colors mt-0.5 sm:mt-1 line-clamp-1">
                        {rel.name}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-slate-500 line-clamp-2 mt-1 sm:mt-1.5 leading-snug sm:leading-relaxed break-words">{rel.description}</p>
                    </div>
                  </div>
                  <div className="px-2.5 py-2 sm:px-4 sm:py-3 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-1.5 text-[10px] sm:text-xs font-bold text-slate-700">
                    <span className="truncate tabular-nums min-w-0">MOQ: {rel.specification?.moq || '500 Kg'}</span>
                    <span className="text-[#009bb3] inline-flex items-center gap-0.5 sm:gap-1 whitespace-nowrap shrink-0">
                      <span>{d.viewSpecs}</span>
                      <ArrowRight className="w-3 h-3 rtl:rotate-180" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
