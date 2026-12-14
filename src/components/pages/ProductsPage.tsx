import { useState, useMemo, useEffect } from 'react';
import {
  Fish,
  Search,
  ShieldCheck,
  ArrowRight,
  Download,
  Package,
  Globe2
} from 'lucide-react';
import { ExportCommodity, ProductCategory } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';
import { getAllCategoryLabel, getCategoryLabel } from '../../i18n/categoryLabels';
import { getLocalizedCommodity, getLocalizedProductCategory } from '../../utils/localizedData';

interface ProductsPageProps {
  products: ExportCommodity[];
  categories?: ProductCategory[];
  activeCategorySlug?: string;
  onSelectCategorySlug?: (slug: string | null) => void;
  onSelectProduct: (product: ExportCommodity) => void;
  onRequestQuote: (commodityName?: string) => void;
  onRequestSample?: (product: ExportCommodity) => void;
  onOpenCatalogModal?: () => void;
  onNavigateHome: () => void;
}

export default function ProductsPage({
  products,
  categories: supabaseCategories = [],
  activeCategorySlug,
  onSelectCategorySlug,
  onSelectProduct,
  onRequestQuote,
  onOpenCatalogModal,
  onNavigateHome
}: ProductsPageProps) {
  const { currentLang, ui } = useTranslation();
  const [searchQuery, setSearchQuery] = useState(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('q') || '';
  });
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const sortedActiveCategories = useMemo(
    () =>
      [...supabaseCategories]
        .filter((cat) => cat.isActive !== false)
        .sort((a, b) => Number(a.sortOrder ?? 0) - Number(b.sortOrder ?? 0) || a.name.localeCompare(b.name)),
    [supabaseCategories]
  );

  // Synchronize selected category with activeCategorySlug or ?category= URL query
  useEffect(() => {
    if (activeCategorySlug) {
      const target = activeCategorySlug.trim().toLowerCase();
      const matched = sortedActiveCategories.find(
        (cat) => cat.slug.toLowerCase() === target || cat.id.toLowerCase() === target
      );
      if (matched) {
        setSelectedCategoryId(matched.id);
      }
      return;
    }

    if (typeof window !== 'undefined') {
      const catParam = new URLSearchParams(window.location.search).get('category');
      if (catParam) {
        const lowerParam = catParam.trim().toLowerCase();
        const matched = sortedActiveCategories.find(
          (cat) =>
            cat.slug.toLowerCase() === lowerParam ||
            cat.id.toLowerCase() === lowerParam ||
            cat.name.toLowerCase() === lowerParam
        );
        if (matched) {
          setSelectedCategoryId(matched.id);
          return;
        }
      }
    }

    setSelectedCategoryId('all');
  }, [activeCategorySlug, sortedActiveCategories]);

  const localizedProducts = useMemo(
    () => products.map((p) => getLocalizedCommodity(p, currentLang)),
    [products, currentLang]
  );

  const activeCategoryObj = useMemo(() => {
    if (selectedCategoryId === 'all') return null;
    const raw = sortedActiveCategories.find((cat) => cat.id === selectedCategoryId);
    return raw ? getLocalizedProductCategory(raw, currentLang) : null;
  }, [selectedCategoryId, sortedActiveCategories, currentLang]);

  const getProductCategoryBadge = (product: ExportCommodity): string => {
    const matched = sortedActiveCategories.find(
      (cat) => cat.id === product.categoryId || cat.name.toLowerCase() === product.category.trim().toLowerCase()
    );
    if (matched) {
      return getLocalizedProductCategory(matched, currentLang).name;
    }
    return getCategoryLabel('product', product.category, currentLang);
  };

  const handleCategoryTabClick = (cat: ProductCategory | null) => {
    if (!cat) {
      setSelectedCategoryId('all');
      if (onSelectCategorySlug) {
        onSelectCategorySlug(null);
      }
      return;
    }
    setSelectedCategoryId(cat.id);
    if (onSelectCategorySlug) {
      onSelectCategorySlug(cat.slug);
    }
  };

  const filteredProducts = useMemo(() => {
    const rawActiveCat =
      selectedCategoryId === 'all'
        ? null
        : sortedActiveCategories.find((c) => c.id === selectedCategoryId) || null;

    return localizedProducts.filter((product) => {
      const matchesCategory =
        selectedCategoryId === 'all' ||
        product.categoryId === selectedCategoryId ||
        (rawActiveCat &&
          (product.category.trim().toLowerCase() === rawActiveCat.name.trim().toLowerCase() ||
            product.category.trim().toLowerCase() === rawActiveCat.slug.trim().toLowerCase()));
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        (product.name && product.name.toLowerCase().includes(q)) ||
        (product.indonesianName && product.indonesianName.toLowerCase().includes(q)) ||
        (product.hsCode && product.hsCode.toLowerCase().includes(q)) ||
        (product.origin && product.origin.toLowerCase().includes(q)) ||
        (product.description && product.description.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [localizedProducts, selectedCategoryId, sortedActiveCategories, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-14">
      {/* Top Breadcrumb & Title Section */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium flex-wrap" aria-label="Breadcrumb">
            <button type="button" onClick={onNavigateHome} className="hover:text-[#009bb3] transition-colors cursor-pointer">
              {ui.common.home}
            </button>
            <span>/</span>
            {activeCategoryObj ? (
              <>
                <button
                  type="button"
                  onClick={() => handleCategoryTabClick(null)}
                  className="hover:text-[#009bb3] transition-colors cursor-pointer"
                >
                  {ui.common.products}
                </button>
                <span>/</span>
                <span className="text-slate-900 font-semibold">{activeCategoryObj.name}</span>
              </>
            ) : (
              <span className="text-slate-900 font-semibold">{ui.common.products}</span>
            )}
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl flex flex-col sm:flex-row sm:items-center gap-5">
              {activeCategoryObj?.imageUrl && (
                <img
                  src={activeCategoryObj.imageUrl}
                  alt={activeCategoryObj.name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border border-slate-200 shrink-0 shadow-xs"
                />
              )}
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-[#009bb3] text-xs font-bold uppercase tracking-wider mb-3">
                  <Fish className="w-3.5 h-3.5" />
                  <span>{activeCategoryObj ? ui.common.products : ui.productsPage.badge}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-serif-display">
                  {activeCategoryObj ? activeCategoryObj.name : ui.productsPage.title}
                </h1>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {activeCategoryObj?.description || ui.productsPage.subtitle}
                </p>
              </div>
            </div>

            {/* Catalog Download & RFQ Top Action */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenCatalogModal}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 transition shadow-sm cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#009bb3]" />
                <span>{ui.common.eCatalog}</span>
              </button>
              <button
                type="button"
                onClick={() => onRequestQuote()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#009bb3] text-white text-sm font-bold hover:bg-[#0d8a9e] transition shadow-md shadow-[#009bb3]/20 cursor-pointer"
              >
                <span>{ui.common.requestQuote}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>

          {/* Quick Filter Bar */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Category Pills from Supabase */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
              <button
                type="button"
                onClick={() => handleCategoryTabClick(null)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategoryId === 'all'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {getAllCategoryLabel('product', currentLang)}
              </button>

              {sortedActiveCategories.map((cat) => {
                const locCat = getLocalizedProductCategory(cat, currentLang);
                const isSelected = selectedCategoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryTabClick(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {locCat.name}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.productsPage.searchPlaceholder}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#009bb3] focus:ring-1 focus:ring-[#009bb3] transition"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Product Grid */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6 sm:mt-10">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-6">
          <p className="text-xs text-slate-500 font-medium">
            {ui.productsPage.showingCount(filteredProducts.length)}
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{ui.productsPage.testedNote}</span>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900">{ui.productsPage.noMatchTitle}</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
              {ui.productsPage.noMatchDesc}
            </p>
            <button
              type="button"
              onClick={() => {
                handleCategoryTabClick(null);
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-[#009bb3] bg-cyan-50 hover:bg-cyan-100 rounded-lg transition cursor-pointer"
            >
              {ui.common.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6 lg:gap-8">
            {filteredProducts.map((product) => {
              return (
                <div
                  key={product.id}
                  className="group min-w-0 bg-white rounded-xl sm:rounded-2xl border border-slate-200 overflow-hidden hover:border-[#009bb3] hover:shadow-xl hover:shadow-[#009bb3]/5 transition-all duration-300 flex flex-col justify-between hover:-translate-y-0.5 sm:hover:-translate-y-1"
                >
                  <div className="min-w-0">
                    {/* Product Image */}
                    <div
                      onClick={() => onSelectProduct(product)}
                      className="relative aspect-square sm:aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer"
                    >
                      <img
                        src={product.imageUrl || '/images/products/exp-teri-nasi-1.png'}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-1.5 left-1.5 right-1.5 sm:top-3 sm:left-3 sm:right-3 flex items-center justify-between gap-1 pointer-events-none">
                        <span className="bg-slate-900/80 backdrop-blur-sm text-white px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[8px] sm:text-[10px] font-bold uppercase tracking-wider truncate min-w-0">
                          {getProductCategoryBadge(product)}
                        </span>
                        {product.hsCode && (
                          <span className="bg-white/90 backdrop-blur-sm text-slate-700 px-1.5 sm:px-2 py-0.5 rounded text-[8px] sm:text-[10px] font-mono font-semibold tabular-nums shrink-0">
                            HS {product.hsCode}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-2.5 sm:p-6">
                      <h3
                        onClick={() => onSelectProduct(product)}
                        className="text-xs sm:text-base md:text-lg font-bold text-slate-900 group-hover:text-[#009bb3] transition-colors leading-tight sm:leading-snug line-clamp-1 cursor-pointer"
                      >
                        {product.name}
                      </h3>
                      <p className="text-[10px] sm:text-xs text-slate-500 italic mt-0.5 line-clamp-1">
                        {product.indonesianName}
                      </p>

                      <p className="text-[11px] sm:text-xs text-slate-600 mt-1.5 sm:mt-3 line-clamp-2 leading-snug sm:leading-relaxed break-words">
                        {product.description}
                      </p>

                      {/* Key Export Specs Matrix */}
                      <div className="mt-2 sm:mt-4 pt-2 sm:pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-2 text-[9px] sm:text-[11px]">
                        <div className="bg-slate-50 px-1.5 py-1 sm:p-2 rounded-lg border border-slate-100 flex items-center justify-between gap-1.5 sm:block min-w-0">
                          <span className="text-slate-400 block text-[8px] sm:text-[10px] uppercase font-semibold shrink-0">{ui.productsPage.gradeLabel}</span>
                          <span className="font-semibold text-slate-800 truncate block min-w-0 text-right sm:text-left">{product.specification?.grade || 'Export Grade'}</span>
                        </div>
                        <div className="bg-slate-50 px-1.5 py-1 sm:p-2 rounded-lg border border-slate-100 flex items-center justify-between gap-1.5 sm:block min-w-0">
                          <span className="text-slate-400 block text-[8px] sm:text-[10px] uppercase font-semibold shrink-0">{ui.productsPage.moqLabel}</span>
                          <span className="font-semibold text-slate-800 truncate block min-w-0 text-right sm:text-left tabular-nums">{product.specification?.moq || ui.productsPage.contactUsValue}</span>
                        </div>
                        <div className="bg-slate-50 p-1.5 sm:p-2 rounded-lg border border-slate-100 hidden sm:block min-w-0">
                          <span className="text-slate-400 block text-[10px] uppercase font-semibold">{ui.productsPage.moistureLabel}</span>
                          <span className="font-semibold text-slate-800 tabular-nums truncate block">{product.specification?.moisture || 'Standard Low'}</span>
                        </div>
                        <div className="bg-slate-50 p-1.5 sm:p-2 rounded-lg border border-slate-100 hidden sm:block min-w-0">
                          <span className="text-slate-400 block text-[10px] uppercase font-semibold">{ui.productsPage.originLabel}</span>
                          <span className="font-semibold text-slate-800 truncate block">{product.origin || 'Indonesia'}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-2 sm:p-6 pt-2 sm:pt-0 border-t border-slate-100 bg-slate-50/50 mt-1 sm:mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-1.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex items-center justify-center sm:justify-start gap-1 text-[10px] sm:text-xs font-bold text-[#009bb3] hover:text-[#0d8a9e] transition py-1 sm:py-0 cursor-pointer"
                    >
                      <span>{ui.common.viewDetails}</span>
                      <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 rtl:rotate-180" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestQuote(product.name)}
                      className="px-2 sm:px-3.5 py-1.5 rounded-lg bg-slate-900 text-white text-[10px] sm:text-xs font-semibold hover:bg-[#009bb3] transition shadow-2xs text-center cursor-pointer"
                    >
                      {ui.common.requestQuote}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom B2B Reassurance Banner */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 to-cyan-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-[#009bb3]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-4">
              <Globe2 className="w-3.5 h-3.5" />
              <span>{ui.productsPage.oemBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight font-serif-display">
              {ui.productsPage.oemTitle}
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              {ui.productsPage.oemDesc}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onRequestQuote('Custom Packaging / Private Label')}
                className="px-6 py-3 rounded-xl bg-[#009bb3] text-white font-bold text-sm hover:bg-[#0d8a9e] transition shadow-lg shadow-[#009bb3]/30 cursor-pointer"
              >
                {ui.productsPage.inquireOem}
              </button>
              <button
                type="button"
                onClick={onOpenCatalogModal}
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition cursor-pointer"
              >
                {ui.productsPage.downloadSpecs}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
