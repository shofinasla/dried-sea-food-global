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
import { ExportCommodity } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';
import { getCategoryLabel } from '../../i18n/categoryLabels';
import { getLocalizedCommodity } from '../../utils/localizedData';
import { trackMetaEvent } from '../../utils/analytics';

interface ProductDetailPageProps {
  product: ExportCommodity;
  allProducts: ExportCommodity[];
  onSelectProduct: (p: ExportCommodity) => void;
  onRequestQuote: (productName: string) => void;
  onRequestSample: (productName: string) => void;
  onNavigateProducts: () => void;
  onNavigateHome: () => void;
}

export default function ProductDetailPage({
  product,
  allProducts,
  onSelectProduct,
  onRequestQuote,
  onRequestSample,
  onNavigateProducts,
  onNavigateHome
}: ProductDetailPageProps) {
  const { currentLang } = useTranslation();
  const localizedProduct = getLocalizedCommodity(product, currentLang);
  const localizedAllProducts = allProducts.map((p) => getLocalizedCommodity(p, currentLang));

  const images =
    localizedProduct.galleryImages && localizedProduct.galleryImages.length > 0
      ? localizedProduct.galleryImages
      : [localizedProduct.imageUrl || '/images/products/exp-teri-nasi-1.png'];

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

  const ui = {
    home: currentLang === 'id' ? 'Beranda' : currentLang === 'ar' ? 'الرئيسية' : 'Home',
    products: currentLang === 'id' ? 'Produk Ekspor' : currentLang === 'ar' ? 'المنتجات' : 'Products',
    backToCatalog:
      currentLang === 'id'
        ? 'Kembali ke Katalog Produk'
        : currentLang === 'ar'
          ? 'العودة إلى الكتالوج'
          : 'Back to Catalog',
    categoryLabel: getCategoryLabel('product', localizedProduct.category, currentLang),
    photoCount: (cur: number, total: number) =>
      currentLang === 'id'
        ? `Foto ${cur} dari ${total}`
        : currentLang === 'ar'
          ? `صورة ${cur} من ${total}`
          : `Photo ${cur} of ${total}`,
    specSheetTitle:
      currentLang === 'id'
        ? 'Lembar Spesifikasi Mutu Ekspor'
        : currentLang === 'ar'
          ? 'ورقة المواصفات الفنية للتصدير'
          : 'Export Quality Specification Sheet',
    origin: currentLang === 'id' ? 'Wilayah Asal' : currentLang === 'ar' ? 'ميناء المنشأ' : 'Origin Region',
    grade: currentLang === 'id' ? 'Standar Grade' : currentLang === 'ar' ? 'معيار الجودة' : 'Grade Standard',
    moisture: currentLang === 'id' ? 'Kadar Air (Moisture)' : currentLang === 'ar' ? 'نسبة الرطوبة' : 'Moisture Content',
    packaging: currentLang === 'id' ? 'Standar Kemasan' : currentLang === 'ar' ? 'التعبئة والتغليف' : 'Packaging Standard',
    moq: currentLang === 'id' ? 'Minimum Order (MOQ)' : currentLang === 'ar' ? 'الحد الأدنى للطلب' : 'Minimum Order (MOQ)',
    supplyCapacity: currentLang === 'id' ? 'Kapasitas Pasokan' : currentLang === 'ar' ? 'طاقة الإمداد' : 'Supply Capacity',
    shelfLife: currentLang === 'id' ? 'Masa Simpan' : currentLang === 'ar' ? 'مدة الصلاحية' : 'Shelf Life',
    characteristics:
      currentLang === 'id' ? 'Karakteristik Fisik' : currentLang === 'ar' ? 'الخصائص الفيزيائية' : 'Physical Characteristics',
    certifications:
      currentLang === 'id'
        ? 'Sertifikat & Izin Laboratorium Tersedia'
        : currentLang === 'ar'
          ? 'الشهادات والتحاليل المخبرية المتوفرة'
          : 'Available Certificates & Lab Permits',
    destinations:
      currentLang === 'id'
        ? 'Destinasi Utama Ekspor Komoditas Ini'
        : currentLang === 'ar'
          ? 'وجهات التصدير الرئيسية لهذه السلعة'
          : 'Key Export Destinations for this Commodity',
    requestQuote:
      currentLang === 'id'
        ? 'Minta Penawaran Harga (FOB / CIF / CFR)'
        : currentLang === 'ar'
          ? 'طلب عرض أسعار رسمي (FOB / CIF / CFR)'
          : 'Request Price Quotation (FOB / CIF / CFR)',
    requestSample: currentLang === 'id' ? 'Minta Sampel Produk' : currentLang === 'ar' ? 'طلب عينة' : 'Request Sample',
    directPrice:
      currentLang === 'id'
        ? 'Harga langsung produsen eksportir'
        : currentLang === 'ar'
          ? 'تسعير مباشر من المصدر'
          : 'Direct manufacturer pricing',
    freightSupport:
      currentLang === 'id'
        ? 'Dukungan pengiriman kontainer laut & kargo udara'
        : currentLang === 'ar'
          ? 'دعم الشحن البحري والجوي الدولي'
          : 'International container freight support',
    tabSpecs: currentLang === 'id' ? 'Spesifikasi Lengkap' : currentLang === 'ar' ? 'المواصفات الكاملة' : 'Full Specifications',
    tabPackaging: currentLang === 'id' ? 'Kemasan & Logistik' : currentLang === 'ar' ? 'التعبئة واللوجستيات' : 'Packaging & Logistics',
    tabCompliance: currentLang === 'id' ? 'Mutu & Karantina' : currentLang === 'ar' ? 'الجودة والامتثال' : 'Quality & Compliance',
    tabFaq: currentLang === 'id' ? 'Tanya Jawab B2B' : currentLang === 'ar' ? 'الأسئلة الشائعة' : 'B2B FAQs',
    relatedTitle:
      currentLang === 'id'
        ? 'Komoditas Ekspor Terkait Lainnya'
        : currentLang === 'ar'
          ? 'سلع تصدير أخرى ذات صلة'
          : 'Related Export Commodities',
    relatedSubtitle:
      currentLang === 'id'
        ? 'Pilihan hasil laut kering lainnya yang dapat digabungkan dalam satu pengiriman kontainer.'
        : currentLang === 'ar'
          ? 'منتجات بحرية مجففة متاحة للشحن المجمع في حاوية واحدة.'
          : 'Complementary dried seafood varieties available for consolidated container shipping.',
    viewAllProducts:
      currentLang === 'id' ? 'Lihat Semua Produk' : currentLang === 'ar' ? 'عرض جميع المنتجات' : 'View All Products',
    viewSpecs: currentLang === 'id' ? 'Detail & Spek' : currentLang === 'ar' ? 'المواصفات' : 'Specs'
  };

  const productFaqs =
    currentLang === 'id'
      ? [
          {
            q: `Berapa waktu persiapan produksi dan pengiriman untuk ${localizedProduct.name}?`,
            a: `Persiapan standar ekspor membutuhkan 7 hingga 14 hari kerja sejak konfirmasi Purchase Order & L/C untuk kontainer 20ft FCL. Pengiriman kargo udara prioritas dapat dikirim dalam 4 hingga 6 hari kerja.`
          },
          {
            q: `Apakah kemasan dapat disesuaikan dengan merek kami sendiri (Private Label / OEM)?`,
            a: `Ya. Kami menyediakan layanan OEM penuh mulai dari vacuum pouch ritel 100g, 250g, 500g, 1kg dengan label nutrisi multibahasa hingga master carton ekspor 10kg/20kg.`
          },
          {
            q: `Dokumen ekspor apa saja yang disertakan dalam setiap pengiriman?`,
            a: `Setiap pengiriman dilengkapi Health Certificate resmi BKIPM KKP, Certificate of Origin (COO Form E / AK / D), Commercial Invoice, Packing List, Bill of Lading, dan Certificate of Analysis (COA) bebas formalin.`
          },
          {
            q: `Metode pembayaran ekspor apa yang didukung?`,
            a: `Kami menerima Irrevocable Letter of Credit (L/C at sight) maupun Telegraphic Transfer (T/T: uang muka 30% dan pelunasan 70% terhadap salinan dokumen pengapalan & Bill of Lading).`
          }
        ]
      : [
          {
            q: `What is the standard production and dispatch lead time for ${localizedProduct.name}?`,
            a: `Standard export preparation takes 7 to 14 business days from Purchase Order & L/C confirmation for 20ft FCL shipments. Express air freight for priority commodities can be dispatched within 4 to 6 business days.`
          },
          {
            q: `Can you customize the packaging with our private label (OEM)?`,
            a: `Yes. We provide full OEM packaging options ranging from 100g, 250g, 500g, 1kg retail vacuum pouches with your branding and multi-language nutrition panels, up to 10kg/20kg corrugated master export cartons.`
          },
          {
            q: `What documentation is supplied with this export consignment?`,
            a: `Each shipment is accompanied by an official Health Certificate from BKIPM (Fish Quarantine and Inspection Agency), Certificate of Origin (COO Form E / AK / D), Commercial Invoice, Packing List, Bill of Lading, and KAN-accredited Certificate of Analysis (COA).`
          },
          {
            q: `What are your standard export payment terms?`,
            a: `We accept Irrevocable Letter of Credit (L/C at sight) from prime international banks and Telegraphic Transfer (T/T Wire Transfer: 30% advance, 70% against copy of shipping documents & Bill of Lading).`
          }
        ];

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
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-24 pb-20">
      {/* Top Breadcrumb & Back Navigation */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <nav
            className="flex items-center gap-2 text-xs text-slate-500 font-medium overflow-x-auto whitespace-nowrap"
            aria-label="Breadcrumb"
          >
            <button onClick={onNavigateHome} className="hover:text-[#009bb3] transition-colors cursor-pointer">
              {ui.home}
            </button>
            <span aria-hidden="true">/</span>
            <button onClick={onNavigateProducts} className="hover:text-[#009bb3] transition-colors cursor-pointer">
              {ui.products}
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-slate-500">{ui.categoryLabel}</span>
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
            <span>{ui.backToCatalog}</span>
          </button>
        </div>
      </div>

      {/* Main Product Hero Split */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Sticky Gallery + Permits & Destinations */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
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
                  {ui.photoCount(activeImageIndex + 1, images.length)}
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
                <span>{ui.certifications}</span>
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
                  <span>{ui.destinations}</span>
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
                  <span>{ui.categoryLabel}</span>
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
                <h2 className="text-xs font-bold text-slate-900 tracking-wide mb-3">{ui.specSheetTitle}</h2>
                <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 bg-slate-50/70 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                    <span className="text-slate-500 font-medium">{ui.origin}</span>
                    <span className="sm:col-span-2 text-slate-900 font-semibold">
                      {localizedProduct.origin || 'Indonesia'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                    <span className="text-slate-500 font-medium">{ui.grade}</span>
                    <span className="sm:col-span-2 text-[#009bb3] font-bold">
                      {localizedProduct.specification?.grade || 'Export Grade A'}
                    </span>
                  </div>
                  {localizedProduct.specification?.moisture && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                      <span className="text-slate-500 font-medium">{ui.moisture}</span>
                      <span className="sm:col-span-2 text-slate-800 tabular-nums">
                        {localizedProduct.specification.moisture}
                      </span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                    <span className="text-slate-500 font-medium">{ui.packaging}</span>
                    <span className="sm:col-span-2 text-slate-800">
                      {localizedProduct.specification?.packaging || localizedProduct.packaging || 'Master Carton 10 Kg'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                    <span className="text-slate-500 font-medium">{ui.moq}</span>
                    <span className="sm:col-span-2 text-[#519992] font-bold tabular-nums">
                      {localizedProduct.specification?.moq ||
                        (localizedProduct.moqKg ? `${localizedProduct.moqKg} Kg` : '500 Kg')}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                    <span className="text-slate-500 font-medium">{ui.supplyCapacity}</span>
                    <span className="sm:col-span-2 text-slate-800 tabular-nums">
                      {localizedProduct.supplyCapacity || '25 MT / Month'}
                    </span>
                  </div>
                  {localizedProduct.specification?.shelfLife && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                      <span className="text-slate-500 font-medium">{ui.shelfLife}</span>
                      <span className="sm:col-span-2 text-slate-800">{localizedProduct.specification.shelfLife}</span>
                    </div>
                  )}
                  {localizedProduct.specification?.colorTexture && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3">
                      <span className="text-slate-500 font-medium">{ui.characteristics}</span>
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
                    <span>{ui.requestQuote}</span>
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
                    <span>{ui.requestSample}</span>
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
                    <span>WhatsApp</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{ui.directPrice}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{ui.freightSupport}</span>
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
              {ui.tabSpecs}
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
              {ui.tabPackaging}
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
              {ui.tabCompliance}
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
              {ui.tabFaq}
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'specs' && (
              <div className="space-y-5">
                <h3 className="text-lg font-bold text-slate-900">{ui.specSheetTitle}</h3>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <tbody className="divide-y divide-slate-200">
                      <tr className="bg-slate-50/80">
                        <td className="py-3 px-4 font-bold text-slate-700 w-1/3">Commercial Name</td>
                        <td className="py-3 px-4 text-slate-900">{localizedProduct.name}</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-slate-700">Indonesian Local Name</td>
                        <td className="py-3 px-4 text-slate-900">{localizedProduct.indonesianName}</td>
                      </tr>
                      <tr className="bg-slate-50/80">
                        <td className="py-3 px-4 font-bold text-slate-700">Harmonized System (HS) Code</td>
                        <td className="py-3 px-4 font-mono tabular-nums font-bold text-slate-900">
                          {localizedProduct.hsCode || '-'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-slate-700">{ui.origin}</td>
                        <td className="py-3 px-4 text-slate-900">{localizedProduct.origin || 'Indonesia'}</td>
                      </tr>
                      <tr className="bg-slate-50/80">
                        <td className="py-3 px-4 font-bold text-slate-700">{ui.grade}</td>
                        <td className="py-3 px-4 text-slate-900">
                          {localizedProduct.specification?.grade || 'Super AAA Grade'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-slate-700">{ui.moisture}</td>
                        <td className="py-3 px-4 text-slate-900 tabular-nums">
                          {localizedProduct.specification?.moisture || '10% - 12% Max'}
                        </td>
                      </tr>
                      <tr className="bg-slate-50/80">
                        <td className="py-3 px-4 font-bold text-slate-700">{ui.characteristics}</td>
                        <td className="py-3 px-4 text-slate-900">
                          {localizedProduct.specification?.colorTexture || 'Natural hue, crisp texture, 0% chemicals'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-slate-700">Chemical / Preservative Additives</td>
                        <td className="py-3 px-4 text-emerald-700 font-bold">
                          100% Free of Formalin, Borax, and Bleaching Agents
                        </td>
                      </tr>
                      <tr className="bg-slate-50/80">
                        <td className="py-3 px-4 font-bold text-slate-700">{ui.shelfLife}</td>
                        <td className="py-3 px-4 text-slate-900">
                          {localizedProduct.specification?.shelfLife || '12 Months in clean, dry ambient environment'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-slate-700">{ui.supplyCapacity}</td>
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
                <h3 className="text-lg font-bold text-slate-900">Packaging Specifications &amp; Container Loading</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                      <Package className="w-4 h-4 text-[#009bb3]" />
                      <span>Primary Retail / Foodservice Options</span>
                    </div>
                    <ul className="text-xs text-slate-600 space-y-2 list-disc list-inside">
                      <li>Vacuum pouch: 100g, 250g, 500g, and 1,000g food-grade multilayer nylon</li>
                      <li>Nitrogen-flushed retail pillow bags for extended shelf freshness</li>
                      <li>Private label OEM packaging available upon buyer artwork approval</li>
                      <li>Multi-language nutrition facts compliant with FDA / EU / GCC labeling</li>
                    </ul>
                  </div>

                  <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                      <Warehouse className="w-4 h-4 text-[#009bb3]" />
                      <span>Master Outer Export Packaging</span>
                    </div>
                    <ul className="text-xs text-slate-600 space-y-2 list-disc list-inside">
                      <li>5-ply corrugated heavy-duty export carton (10 Kg or 20 Kg net)</li>
                      <li>Desiccant silica gel packets included in every master carton</li>
                      <li>Stretch-wrapped and strapped on heat-treated standard ISPM-15 wooden pallets</li>
                      <li>Custom outer shipping marks, barcodes, and QR tracking codes</li>
                    </ul>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-cyan-50/60 border border-cyan-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-cyan-950">
                    <Globe2 className="w-4 h-4 text-[#009bb3] shrink-0" />
                    <span>
                      Incoterms Supported:{' '}
                      <strong>FOB Tanjung Priok (Jakarta), CIF, CFR, or Air Freight EXW</strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRequestQuote(localizedProduct.name)}
                    className="font-bold text-[#009bb3] hover:underline whitespace-nowrap shrink-0 cursor-pointer text-left sm:text-right"
                  >
                    {ui.requestQuote} &rarr;
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'compliance' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-900">Quarantine, Hygiene &amp; Laboratory Verification</h3>
                <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                  Every production lot undergoes stringent multi-stage inspection starting from fresh fish landing at
                  Muara Baru port, solar dome moisture reduction, manual optical sorting, to independent KAN-accredited
                  lab testing.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl border border-slate-200 text-center space-y-2">
                    <Award className="w-8 h-8 text-emerald-600 mx-auto" />
                    <h4 className="font-bold text-xs text-slate-900">BKIPM Quarantine</h4>
                    <p className="text-[11px] text-slate-500">
                      Official Health Certificate issued for every export container lot.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-200 text-center space-y-2">
                    <ShieldCheck className="w-8 h-8 text-[#009bb3] mx-auto" />
                    <h4 className="font-bold text-xs text-slate-900">HACCP Grade A</h4>
                    <p className="text-[11px] text-slate-500">
                      Certified hazard analysis critical control points processing line.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-200 text-center space-y-2">
                    <FileCheck2 className="w-8 h-8 text-indigo-600 mx-auto" />
                    <h4 className="font-bold text-xs text-slate-900">0% Formalin Lab Test</h4>
                    <p className="text-[11px] text-slate-500">
                      Negative chemical test results with detailed COA report available.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'faq' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900">Frequently Asked Questions for Importers</h3>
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
                <h3 className="text-xl font-bold text-slate-900 font-serif-display">{ui.relatedTitle}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{ui.relatedSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={onNavigateProducts}
                className="text-xs font-bold text-[#009bb3] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{ui.viewAllProducts}</span>
                <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => onSelectProduct(rel)}
                  className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-[#009bb3] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between hover:-translate-y-0.5"
                >
                  <div>
                    <div className="aspect-[4/3] sm:aspect-[16/10] bg-slate-100 overflow-hidden">
                      <img
                        src={rel.imageUrl || '/images/products/exp-teri-nasi-1.png'}
                        alt={rel.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-[11px] font-semibold text-[#009bb3] truncate">
                        {getCategoryLabel('product', rel.category, currentLang)}
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 group-hover:text-[#009bb3] transition-colors mt-1 line-clamp-1">
                        {rel.name}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1.5 leading-relaxed">{rel.description}</p>
                    </div>
                  </div>
                  <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-2 text-xs font-bold text-slate-700">
                    <span className="truncate tabular-nums">MOQ: {rel.specification?.moq || '500 Kg'}</span>
                    <span className="text-[#009bb3] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <span>{ui.viewSpecs}</span>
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
