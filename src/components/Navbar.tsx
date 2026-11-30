import React, { useEffect, useRef, useState } from 'react';
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { AppView, Language, Product, ProductCategory } from '../types';
import { CATEGORY_LABELS, getUi } from '../i18n/translations';
import { formatEgp, tText } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  activeView: AppView;
  onNavigateView: (view: AppView) => void;
  onSelectCategory: (cat: ProductCategory | 'bestsellers' | 'all') => void;
  products: Product[];
  onOpenProduct: (product: Product) => void;
  cartCount: number;
  onOpenCart: () => void;
  wishlistCount: number;
  wishlistOnly: boolean;
  onToggleWishlistFilter: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const NAV_CATEGORIES: (ProductCategory | 'bestsellers')[] = [
  'skincare',
  'makeup',
  'serums',
  'sets',
  'bestsellers',
];

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  activeView,
  onNavigateView,
  onSelectCategory,
  products,
  onOpenProduct,
  cartCount,
  onOpenCart,
  wishlistCount,
  wishlistOnly,
  onToggleWishlistFilter,
  searchQuery,
  onSearchChange,
}) => {
  const ui = getUi(lang);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const suggestions = searchQuery.trim()
    ? products
        .filter((p) => {
          const q = searchQuery.toLowerCase();
          return (
            p.name.ar.toLowerCase().includes(q) ||
            p.name.en.toLowerCase().includes(q) ||
            p.tagline.ar.toLowerCase().includes(q) ||
            p.tagline.en.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
          );
        })
        .slice(0, 5)
    : [];

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <>
      {/* Non-sticky slim top announcement strip */}
      <div className="border-b border-[#E5DDD3] bg-[#F2ECE4] px-4 py-1.5 text-center text-xs text-[#44403C]">
        {ui.announcement}
      </div>

      {/* Sticky single-row 56px–64px navigation bar */}
      <header className="sticky top-0 z-40 border-b border-[#E5DDD3] bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:gap-8">
          {/* Brand + Mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-md text-[#1C1917] transition-colors hover:bg-[#EFE8DE] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigateView('store');
                onSelectCategory('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-editorial text-2xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 sm:text-[26px]"
            >
              Gstore
            </button>
          </div>

          {/* Center desktop navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-medium text-[#57534E]"
          >
            {NAV_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  onNavigateView('store');
                  onSelectCategory(cat);
                }}
                className="relative py-1 text-[#44403C] transition-colors hover:text-[#1C1917] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:inset-x-0 after:h-[1.5px] after:scale-x-0 after:bg-[#A67C52] after:transition-transform hover:after:scale-x-100"
              >
                {tText(CATEGORY_LABELS[cat], lang)}
              </button>
            ))}

            <span className="h-3.5 w-[1px] bg-[#E5DDD3]" aria-hidden="true" />

            <button
              type="button"
              onClick={() => onNavigateView('quiz')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'quiz'
                  ? 'text-[#A67C52] font-semibold'
                  : 'text-[#44403C] hover:text-[#1C1917]'
              }`}
            >
              {ui.navQuiz}
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('tracking')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'tracking'
                  ? 'text-[#A67C52] font-semibold'
                  : 'text-[#44403C] hover:text-[#1C1917]'
              }`}
            >
              {ui.navTrack}
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('admin')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'admin'
                  ? 'text-[#A67C52] font-semibold'
                  : 'text-[#44403C] hover:text-[#1C1917]'
              }`}
            >
              {ui.navAdmin}
            </button>
          </nav>

          {/* Right actions: Instant search, Language switcher, Wishlist, Bag */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0" ref={searchContainerRef}>
            {/* Search button / inline popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label={ui.searchPlaceholder}
                className="flex h-10 w-10 items-center justify-center rounded-md text-[#1C1917] transition-colors hover:bg-[#EFE8DE]"
              >
                <Search className="h-[18px] w-[18px]" />
              </button>

              {searchOpen && (
                <div
                  className={`absolute top-12 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-xl border border-[#E5DDD3] bg-[#FAF8F5] p-3 shadow-lg ${
                    lang === 'ar' ? 'left-0 sm:left-0' : 'right-0 sm:right-0'
                  }`}
                >
                  <div className="flex items-center gap-2 rounded-lg border border-[#DFD5C8] bg-white px-3 py-2">
                    <Search className="h-4 w-4 text-[#8C847C] shrink-0" />
                    <input
                      type="text"
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => onSearchChange(e.target.value)}
                      placeholder={ui.searchPlaceholder}
                      className="w-full bg-transparent text-sm text-[#1C1917] placeholder:text-[#8C847C] focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => onSearchChange('')}
                        className="text-[#8C847C] hover:text-[#1C1917]"
                        aria-label="Clear search"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {searchQuery.trim() && (
                    <div className="mt-2.5 max-h-72 overflow-y-auto divide-y divide-[#EFE8DE]">
                      {suggestions.length === 0 ? (
                        <p className="py-4 text-center text-xs text-[#57534E]">
                          {ui.noSearchResults}
                        </p>
                      ) : (
                        suggestions.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              onOpenProduct(item);
                              setSearchOpen(false);
                            }}
                            className="flex w-full items-center gap-3 py-2.5 text-start transition-colors hover:bg-[#F2ECE4]/70 px-1.5 rounded-md"
                          >
                            <ProductVisual
                              frame={item.primaryVisual}
                              lang={lang}
                              compact
                              className="h-11 w-11 shrink-0 rounded-md border border-[#E5DDD3]"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium text-[#1C1917]">
                                {tText(item.name, lang)}
                              </p>
                              <p className="text-xs text-[#57534E] tabular-nums">
                                {tText(CATEGORY_LABELS[item.category], lang)} ·{' '}
                                {formatEgp(item.priceEgp, lang)}
                              </p>
                            </div>
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Language switcher */}
            <button
              type="button"
              onClick={onToggleLang}
              className="flex h-9 items-center justify-center rounded-md border border-[#DFD5C8] bg-[#FAF8F5] px-2.5 text-xs font-medium text-[#1C1917] transition-colors hover:border-[#A67C52] whitespace-nowrap shrink-0"
            >
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>

            {/* Wishlist toggle */}
            <button
              type="button"
              onClick={() => {
                onNavigateView('store');
                onToggleWishlistFilter();
              }}
              aria-label={ui.wishlistTitle}
              className={`relative flex h-10 w-10 items-center justify-center rounded-md transition-colors ${
                wishlistOnly && activeView === 'store'
                  ? 'bg-[#EFE8DE] text-[#A67C52]'
                  : 'text-[#1C1917] hover:bg-[#EFE8DE]'
              }`}
            >
              <Heart className={`h-[18px] w-[18px] ${wishlistOnly ? 'fill-[#A67C52] text-[#A67C52]' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 end-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#A67C52] px-1 text-[10px] font-semibold text-white tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag trigger */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={ui.cartTitle}
              className="relative flex h-10 items-center gap-2 rounded-md bg-[#1C1917] px-3 text-xs font-medium text-[#FAF8F5] transition-colors hover:bg-[#332E2B] whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">{ui.cartTitle}</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#A67C52] px-1.5 text-[11px] font-semibold text-white tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            className={`fixed inset-y-0 ${
              lang === 'ar' ? 'right-0' : 'left-0'
            } flex w-72 max-w-[85vw] flex-col bg-[#FAF8F5] p-6 shadow-xl`}
          >
            <div className="flex items-center justify-between border-b border-[#E5DDD3] pb-4">
              <span className="font-editorial text-2xl font-semibold text-[#1C1917]">
                Gstore
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-md text-[#1C1917] hover:bg-[#EFE8DE]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 flex flex-1 flex-col gap-1">
              <button
                type="button"
                onClick={() => {
                  onNavigateView('store');
                  onSelectCategory('all');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-between rounded-lg px-3 py-3 text-start text-sm font-medium text-[#1C1917] hover:bg-[#F2ECE4]"
              >
                {tText(CATEGORY_LABELS.all, lang)}
              </button>

              {NAV_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    onNavigateView('store');
                    onSelectCategory(cat);
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-between rounded-lg px-3 py-3 text-start text-sm font-medium text-[#44403C] hover:bg-[#F2ECE4] hover:text-[#1C1917]"
                >
                  {tText(CATEGORY_LABELS[cat], lang)}
                </button>
              ))}

              <div className="my-3 h-[1px] bg-[#E5DDD3]" />

              <button
                type="button"
                onClick={() => {
                  onNavigateView('quiz');
                  setMobileMenuOpen(false);
                }}
                className={`rounded-lg px-3 py-3 text-start text-sm font-medium ${
                  activeView === 'quiz'
                    ? 'bg-[#EFE8DE] text-[#A67C52]'
                    : 'text-[#44403C] hover:bg-[#F2ECE4]'
                }`}
              >
                {ui.navQuiz}
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigateView('tracking');
                  setMobileMenuOpen(false);
                }}
                className={`rounded-lg px-3 py-3 text-start text-sm font-medium ${
                  activeView === 'tracking'
                    ? 'bg-[#EFE8DE] text-[#A67C52]'
                    : 'text-[#44403C] hover:bg-[#F2ECE4]'
                }`}
              >
                {ui.navTrack}
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigateView('admin');
                  setMobileMenuOpen(false);
                }}
                className={`rounded-lg px-3 py-3 text-start text-sm font-medium ${
                  activeView === 'admin'
                    ? 'bg-[#EFE8DE] text-[#A67C52]'
                    : 'text-[#44403C] hover:bg-[#F2ECE4]'
                }`}
              >
                {ui.navAdmin}
              </button>
            </div>

            <div className="border-t border-[#E5DDD3] pt-4">
              <button
                type="button"
                onClick={() => {
                  onToggleLang();
                  setMobileMenuOpen(false);
                }}
                className="w-full rounded-lg border border-[#DFD5C8] py-2.5 text-sm font-medium text-[#1C1917] hover:border-[#A67C52]"
              >
                {lang === 'ar' ? 'Switch to English (LTR)' : 'التبديل إلى العربية (RTL)'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
