import React, { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import {
  CATEGORY_LABELS,
  CONCERN_ITEMS,
  getUi,
  SKIN_TYPE_LABELS,
} from '../i18n/translations';
import {
  CatalogFilters,
  Language,
  Product,
  ProductCategory,
  SkinConcern,
  SkinType,
  SortOption,
} from '../types';
import { formatEgp, formatNumber, tText } from '../utils/format';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  lang: Language;
  products: Product[];
  filters: CatalogFilters;
  onUpdateFilters: (patch: Partial<CatalogFilters>) => void;
  onResetFilters: () => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
}

const CATEGORIES: (ProductCategory | 'all' | 'bestsellers')[] = [
  'all',
  'skincare',
  'makeup',
  'serums',
  'sets',
  'bestsellers',
];

const SKIN_TYPES: (SkinType | 'all')[] = [
  'all',
  'oily',
  'dry',
  'combination',
  'sensitive',
];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  lang,
  products,
  filters,
  onUpdateFilters,
  onResetFilters,
  wishlist,
  onToggleWishlist,
  onQuickAdd,
  onOpenProduct,
}) => {
  const ui = getUi(lang);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const maxCatalogPrice = Math.max(
    4000,
    ...products.map((p) => p.priceEgp)
  );

  const filteredProducts = products
    .filter((p) => {
      if (filters.category === 'bestsellers') {
        if (!p.isBestSeller) return false;
      } else if (filters.category !== 'all') {
        if (p.category !== filters.category) return false;
      }

      if (filters.skinType !== 'all') {
        if (!p.skinTypes.includes(filters.skinType) && !p.skinTypes.includes('all')) {
          return false;
        }
      }

      if (filters.concern !== 'all') {
        if (!p.concerns.includes(filters.concern)) return false;
      }

      if (p.priceEgp > filters.maxPriceEgp) {
        return false;
      }

      if (filters.wishlistOnly && !wishlist.includes(p.id)) {
        return false;
      }

      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase();
        const match =
          p.name.ar.toLowerCase().includes(q) ||
          p.name.en.toLowerCase().includes(q) ||
          p.tagline.ar.toLowerCase().includes(q) ||
          p.tagline.en.toLowerCase().includes(q) ||
          p.keyIngredients.ar.toLowerCase().includes(q) ||
          p.keyIngredients.en.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    })
    .sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return a.priceEgp - b.priceEgp;
        case 'price-desc':
          return b.priceEgp - a.priceEgp;
        case 'top-rated':
          return b.rating - a.rating || b.reviewCount - a.reviewCount;
        case 'featured':
        default:
          return Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller));
      }
    });

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.skinType !== 'all' ||
    filters.concern !== 'all' ||
    filters.maxPriceEgp < maxCatalogPrice ||
    filters.wishlistOnly ||
    filters.searchQuery.trim() !== '';

  const renderFilterControls = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="text-xs font-semibold tracking-wide text-[#1C1917] uppercase">
          {ui.categoryLabel}
        </h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = filters.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onUpdateFilters({ category: cat })}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#1C1917] text-[#FAF8F5]'
                    : 'bg-[#F2ECE4] text-[#44403C] hover:bg-[#E5DDD3]'
                }`}
              >
                {tText(CATEGORY_LABELS[cat], lang)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Skin Type */}
      <div className="border-t border-[#E5DDD3] pt-5">
        <h3 className="text-xs font-semibold tracking-wide text-[#1C1917] uppercase">
          {ui.skinTypeLabel}
        </h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {SKIN_TYPES.map((st) => {
            const active = filters.skinType === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => onUpdateFilters({ skinType: st })}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#A67C52] text-white'
                    : 'border border-[#DFD5C8] bg-white text-[#44403C] hover:border-[#A67C52]'
                }`}
              >
                {tText(SKIN_TYPE_LABELS[st], lang)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Skin Concern */}
      <div className="border-t border-[#E5DDD3] pt-5">
        <h3 className="text-xs font-semibold tracking-wide text-[#1C1917] uppercase">
          {ui.concernLabel}
        </h3>
        <div className="mt-3 space-y-1.5">
          <button
            type="button"
            onClick={() => onUpdateFilters({ concern: 'all' })}
            className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-xs transition-colors ${
              filters.concern === 'all'
                ? 'bg-[#EFE8DE] font-semibold text-[#1C1917]'
                : 'text-[#57534E] hover:bg-[#F2ECE4]'
            }`}
          >
            <span>{lang === 'ar' ? 'الكل' : 'All Concerns'}</span>
          </button>
          {CONCERN_ITEMS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onUpdateFilters({ concern: c.id as SkinConcern })}
              className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-xs transition-colors ${
                filters.concern === c.id
                  ? 'bg-[#EFE8DE] font-semibold text-[#1C1917]'
                  : 'text-[#57534E] hover:bg-[#F2ECE4]'
              }`}
            >
              <span>{tText(c.title, lang)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range in EGP */}
      <div className="border-t border-[#E5DDD3] pt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold tracking-wide text-[#1C1917] uppercase">
            {ui.maxPriceLabel}
          </h3>
          <span className="text-xs font-semibold text-[#A67C52] tabular-nums">
            {formatEgp(filters.maxPriceEgp, lang)}
          </span>
        </div>
        <input
          type="range"
          min={500}
          max={maxCatalogPrice}
          step={50}
          value={filters.maxPriceEgp}
          onChange={(e) =>
            onUpdateFilters({ maxPriceEgp: Number(e.target.value) })
          }
          className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#E5DDD3] accent-[#A67C52]"
        />
        <div className="mt-1.5 flex justify-between text-[11px] text-[#8C847C] tabular-nums">
          <span>{formatEgp(500, lang)}</span>
          <span>{formatEgp(maxCatalogPrice, lang)}</span>
        </div>
      </div>

      {/* Wishlist filter */}
      <div className="border-t border-[#E5DDD3] pt-5">
        <label className="flex cursor-pointer items-center justify-between gap-2 text-xs font-medium text-[#1C1917]">
          <span>{ui.wishlistOnlyToggle}</span>
          <input
            type="checkbox"
            checked={filters.wishlistOnly}
            onChange={(e) => onUpdateFilters({ wishlistOnly: e.target.checked })}
            className="h-4 w-4 rounded border-[#DFD5C8] accent-[#A67C52]"
          />
        </label>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={onResetFilters}
          className="w-full rounded-lg border border-[#DFD5C8] py-2 text-xs font-medium text-[#57534E] transition-colors hover:border-[#1C1917] hover:text-[#1C1917]"
        >
          {ui.clearFilters}
        </button>
      )}
    </div>
  );

  return (
    <section id="gstore-catalog" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Header & Sort Bar */}
      <div className="flex flex-col gap-4 border-b border-[#E5DDD3] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-editorial text-2xl font-semibold text-[#1C1917] sm:text-3xl">
            {ui.catalogHeading}
          </h2>
          <p className="mt-1 text-sm text-[#57534E]">
            {ui.catalogSub} ·{' '}
            <span className="font-medium text-[#1C1917] tabular-nums">
              {formatNumber(filteredProducts.length, lang)} {ui.showingCount}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile Filter Trigger */}
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#DFD5C8] bg-white px-4 text-xs font-medium text-[#1C1917] hover:border-[#A67C52] lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>{ui.filterButton}</span>
          </button>

          {/* Sort Select */}
          <div className="flex items-center gap-2">
            <label htmlFor="catalog-sort" className="text-xs text-[#57534E] whitespace-nowrap">
              {ui.sortLabel}
            </label>
            <select
              id="catalog-sort"
              value={filters.sortBy}
              onChange={(e) =>
                onUpdateFilters({ sortBy: e.target.value as SortOption })
              }
              className="h-10 rounded-lg border border-[#DFD5C8] bg-white px-3 text-xs font-medium text-[#1C1917] focus:border-[#A67C52] focus:outline-none"
            >
              <option value="featured">{ui.sortFeatured}</option>
              <option value="price-asc">{ui.sortPriceAsc}</option>
              <option value="price-desc">{ui.sortPriceDesc}</option>
              <option value="top-rated">{ui.sortTopRated}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Split: Desktop Filter Sidebar + Product Grid */}
      <div className="mt-8 lg:grid lg:grid-cols-12 lg:gap-8">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 rounded-xl border border-[#E5DDD3] bg-[#FAF8F5] p-5">
            {renderFilterControls()}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#DFD5C8] bg-[#F2ECE4]/50 px-6 py-16 text-center">
              <p className="text-sm text-[#57534E]">{ui.noCatalogResults}</p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-4 rounded-lg bg-[#1C1917] px-5 py-2.5 text-xs font-medium text-[#FAF8F5] hover:bg-[#332E2B]"
              >
                {ui.clearFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  lang={lang}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onQuickAdd={onQuickAdd}
                  onOpenDetails={onOpenProduct}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div
            className={`fixed inset-y-0 ${
              lang === 'ar' ? 'right-0' : 'left-0'
            } flex w-80 max-w-[88vw] flex-col bg-[#FAF8F5] p-5 shadow-xl`}
          >
            <div className="flex items-center justify-between border-b border-[#E5DDD3] pb-4">
              <span className="text-base font-semibold text-[#1C1917]">
                {ui.filterButton}
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-md text-[#1C1917] hover:bg-[#EFE8DE]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 flex-1 overflow-y-auto pb-6">
              {renderFilterControls()}
            </div>
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-3 w-full rounded-lg bg-[#1C1917] py-3 text-sm font-medium text-[#FAF8F5]"
            >
              {lang === 'ar'
                ? `عرض ${formatNumber(filteredProducts.length, lang)} منتج`
                : `Show ${filteredProducts.length} products`}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
