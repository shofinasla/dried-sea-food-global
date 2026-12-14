import { useState } from 'react';
import { 
  Package, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  Search,
  Eye,
  Download
} from 'lucide-react';
import { ExportCommodity, ProductCategory } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import { getAllCategoryLabel, getCategoryLabel } from '../i18n/categoryLabels';
import { getLocalizedCommodity, getLocalizedProductCategory } from '../utils/localizedData';
import { trackMetaEvent } from '../utils/analytics';

interface ExportCommoditiesProps {
  products: ExportCommodity[];
  categories?: ProductCategory[];
  onSelectCommodityForQuote: (commodityName: string) => void;
  onSelectProduct?: (product: ExportCommodity) => void;
  onOpenCatalogModal: () => void;
  onNavigateProducts?: () => void;
}

export default function ExportCommodities({ 
  products,
  categories: supabaseCategories = [],
  onSelectCommodityForQuote,
  onSelectProduct,
  onOpenCatalogModal,
  onNavigateProducts
}: ExportCommoditiesProps) {
  const { t, ui, currentLang } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const localizedProducts = products.map(item => getLocalizedCommodity(item, currentLang));

  const sortedActiveDbCategories = supabaseCategories
    .filter((cat) => cat.isActive !== false)
    .sort((a, b) => Number(a.sortOrder ?? 0) - Number(b.sortOrder ?? 0) || a.name.localeCompare(b.name));

  const categories = [
    { id: 'all', label: getAllCategoryLabel('product', currentLang) },
    ...sortedActiveDbCategories.map((cat) => ({
      id: cat.id,
      label: getLocalizedProductCategory(cat, currentLang).name
    }))
  ];

  const getProductCategoryLabel = (item: ExportCommodity): string => {
    const matched = sortedActiveDbCategories.find(
      (cat) => cat.id === item.categoryId || cat.name.toLowerCase() === item.category.trim().toLowerCase()
    );
    if (matched) {
      return getLocalizedProductCategory(matched, currentLang).name;
    }
    return getCategoryLabel('product', item.category, currentLang);
  };

  const selectedCategoryObj = sortedActiveDbCategories.find((c) => c.id === selectedCategory);

  const filteredCommodities = localizedProducts.filter(item => {
    const matchesCategory =
      selectedCategory === 'all' ||
      item.categoryId === selectedCategory ||
      (selectedCategoryObj &&
        (item.category.trim().toLowerCase() === selectedCategoryObj.name.trim().toLowerCase() ||
          item.category.trim().toLowerCase() === selectedCategoryObj.slug.trim().toLowerCase()));
    const q = searchQuery.toLowerCase();
    const matchesSearch = q === '' || 
      item.name.toLowerCase().includes(q) ||
      item.indonesianName.toLowerCase().includes(q) ||
      item.hsCode.toLowerCase().includes(q) ||
      item.origin.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  // Limit display to exactly 6 products on the main page
  const displayedCommodities = filteredCommodities.slice(0, 6);

  const openCommodityDetail = (commodity: ExportCommodity) => {
    trackMetaEvent('ViewContent', {
      content_name: commodity.name,
      content_category: commodity.category,
      content_ids: [commodity.id],
      content_type: 'product',
      value: commodity.priceUSDPerKg || commodity.price || 0,
      currency: 'USD'
    });
    if (onSelectProduct) {
      onSelectProduct(commodity);
    } else if (onNavigateProducts) {
      onNavigateProducts();
    }
  };

  return (
    <section id="komoditas" className="py-8 sm:py-12 bg-white relative border-t border-b border-slate-200 overflow-hidden">
      {/* Background Decorative Soft Tint */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-teal-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Inspiration from Image 1: KATALOG PRODUK */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-[#009bb3] text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#009bb3]" />
              <span>{t.commodities?.badge || 'KATALOG PRODUK EKSPOR'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight uppercase font-sans">
              {t.commodities?.title || 'Koleksi Komoditas Hasil Laut Kering Kualitas Ekspor'}
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              {t.commodities?.subtitle || 'Diproses dengan higienitas ketat, kadar garam terstandarisasi, dan pengemasan vakum multi-lapis untuk menjaga aroma, tekstur, serta daya simpan maksimal bagi importir mancanegara.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenCatalogModal}
              id="btn-open-catalog-top"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#009bb3] hover:bg-[#008399] text-white font-bold text-xs transition-all shadow-2xs cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{t.commodities?.downloadCatalog || 'Unduh Katalog Ekspor (PDF)'}</span>
            </button>
          </div>
        </div>

        {/* Search & Category Filter Toolbar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
          
          {/* Categories Pill Bar */}
          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#009bb3] text-white shadow-2xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.commodities?.searchPlaceholder || 'Cari nama ikan, cumi, HS Code...'}
              className="w-full bg-slate-50 border border-slate-200 rounded-full pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#009bb3] focus:ring-2 focus:ring-teal-100 transition-all"
            />
          </div>
        </div>

        {/* Commodity Cards Grid - 2 columns on mobile (4 products), 3 on desktop (6 products) */}
        {displayedCommodities.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6 lg:gap-8">
            {displayedCommodities.map((item, idx) => (
              <div
                key={`${item.id}-${item.category}`}
                className={`min-w-0 bg-white border border-slate-200 hover:border-[#009bb3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 group flex-col justify-between hover:-translate-y-0.5 sm:hover:-translate-y-1 ${
                  idx >= 4 ? 'hidden md:flex' : 'flex'
                }`}
              >
                <div className="min-w-0">
                  {/* Photo with badges and zoom overlay */}
                  <div
                    onClick={() => openCommodityDetail(item)}
                    className="relative aspect-square sm:aspect-[16/10] overflow-hidden bg-slate-100 cursor-pointer"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20" />
                    
                    {/* Category & Origin Tags */}
                    <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 flex flex-wrap gap-1 sm:gap-1.5 max-w-[60%]">
                      <span className="px-1.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 text-slate-900 text-[8px] sm:text-[10px] font-extrabold uppercase shadow-2xs truncate">
                        {getProductCategoryLabel(item)}
                      </span>
                      {item.featured && (
                        <span className="hidden sm:inline-flex px-1.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-[#009bb3] to-[#519992] text-white text-[8px] sm:text-[10px] font-extrabold uppercase shadow-sm">
                          {ui.commodities.topProduct}
                        </span>
                      )}
                    </div>

                    <div className="absolute top-1.5 right-1.5 sm:top-3 sm:right-3">
                      <span className="px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[8px] sm:text-[10px] font-mono">
                        HS: {item.hsCode}
                      </span>
                    </div>

                    {/* Quick View Button on Image */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openCommodityDetail(item);
                      }}
                      className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-white/95 hover:bg-[#009bb3] text-slate-800 hover:text-white transition-colors shadow-xs flex items-center justify-center cursor-pointer"
                      title={ui.common.viewDetails}
                      aria-label={ui.common.viewDetails}
                    >
                      <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                  </div>

                  {/* Content Details */}
                  <div className="p-2.5 sm:p-6">
                    <h3
                      onClick={() => openCommodityDetail(item)}
                      className="text-xs sm:text-base md:text-lg font-bold sm:font-black text-slate-950 group-hover:text-[#009bb3] transition-colors line-clamp-1 leading-tight sm:leading-snug cursor-pointer"
                    >
                      {item.name}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-[#519992] font-bold mt-0.5 mb-1.5 sm:mb-3 line-clamp-1">
                      {item.indonesianName}
                    </p>
                    
                    <p className="text-[11px] sm:text-xs text-slate-600 leading-snug sm:leading-relaxed line-clamp-2 mb-2 sm:mb-4 break-words">
                      {item.description}
                    </p>

                    {/* Specs Quick Matrix */}
                    <div className="bg-slate-50 rounded-xl sm:rounded-2xl p-2 sm:p-3.5 border border-slate-100 space-y-1 sm:space-y-2 mb-2 sm:mb-4 text-[9px] sm:text-[11px]">
                      <div className="flex justify-between items-center text-slate-500 gap-1.5 min-w-0">
                        <span className="shrink-0">{ui.commodities.gradeLabel}</span>
                        <span className="text-[#009bb3] font-black truncate min-w-0 text-right">{item.specification?.grade || 'Export Grade A'}</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-500 gap-1.5 min-w-0">
                        <span className="shrink-0">{ui.commodities.moqLabel}</span>
                        <span className="text-slate-800 font-bold truncate min-w-0 text-right">{item.specification?.moq || (item.moqKg ? `${item.moqKg} Kg` : '500 Kg')}</span>
                      </div>
                      <div className="hidden sm:flex justify-between items-center text-slate-500 gap-1.5 min-w-0">
                        <span className="shrink-0">{ui.commodities.originLabel}</span>
                        <span className="text-slate-800 font-semibold text-right max-w-[140px] truncate">{item.origin || 'Indonesia'}</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-500 gap-1.5 min-w-0">
                        <span className="shrink-0">{ui.commodities.supplyLabel}</span>
                        <span className="text-[#519992] font-black truncate min-w-0 text-right">{item.supplyCapacity || '25 MT / Month'}</span>
                      </div>
                    </div>

                    {/* Certifications badges */}
                    <div className="space-y-1 sm:space-y-1.5 hidden xs:block sm:block">
                      <span className="text-[9px] sm:text-[10px] text-slate-500 uppercase tracking-wider font-extrabold block">
                        {ui.commodities.certLabel}
                      </span>
                      <div className="flex flex-wrap gap-1 sm:gap-1.5">
                        {(item.certifications || []).slice(0, 2).map((cert, idx) => (
                          <span 
                            key={idx}
                            className="px-1.5 sm:px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-100 text-[#009bb3] text-[8px] sm:text-[10px] font-bold flex items-center gap-1"
                          >
                            <CheckCircle2 className="w-2 sm:w-2.5 h-2 sm:h-2.5" />
                            <span className="truncate max-w-[75px] sm:max-w-none">{cert}</span>
                          </span>
                        ))}
                        {(item.certifications || []).length > 2 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[8px] sm:text-[10px] font-bold">
                            +{(item.certifications || []).length - 2}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="p-2.5 sm:p-6 pt-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => openCommodityDetail(item)}
                    className="w-full sm:flex-1 py-1.5 sm:py-2.5 px-2 sm:px-3 rounded-lg sm:rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-[10px] sm:text-xs font-bold transition-colors text-center cursor-pointer"
                  >
                    {ui.common.viewDetails}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      trackMetaEvent('InitiateCheckout', {
                        content_name: item.name,
                        content_category: item.category,
                        content_ids: [item.id],
                        content_type: 'product',
                        value: item.priceUSDPerKg || item.price || 0,
                        currency: 'USD'
                      });
                      onSelectCommodityForQuote(item.name);
                    }}
                    className="w-full sm:flex-1 py-1.5 sm:py-2.5 px-2 sm:px-3 rounded-lg sm:rounded-xl bg-[#009bb3] hover:bg-[#008399] text-white text-[10px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-2xs hover:shadow-sm cursor-pointer"
                  >
                    <span>{ui.common.requestQuote}</span>
                    <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 rtl:rotate-180" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center bg-slate-50 rounded-3xl border border-slate-200">
            <Package className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-600 font-semibold text-sm mb-4">{ui.commodities.noResults}</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-[#009bb3] transition-colors"
            >
              {ui.common.resetFilters}
            </button>
          </div>
        )}

        {/* View All Commodities CTA Banner */}
        {onNavigateProducts && (
          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/80 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200">
            <div className="text-center sm:text-left rtl:sm:text-right">
              <span className="text-xs sm:text-sm font-bold text-slate-900 block">
                {ui.commodities.showingCount(displayedCommodities.length, filteredCommodities.length)}
              </span>
              <span className="text-[11px] sm:text-xs text-slate-500">
                {ui.commodities.showingSubtitle}
              </span>
            </div>
            <button
              type="button"
              onClick={onNavigateProducts}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#009bb3] hover:bg-[#008399] text-white text-xs sm:text-sm font-bold transition-all shadow-sm hover:shadow-md cursor-pointer shrink-0"
            >
              <span>{ui.commodities.viewAllProducts}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
