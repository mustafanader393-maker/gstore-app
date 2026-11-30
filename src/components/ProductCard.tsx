import React, { useState } from 'react';
import { Check, Heart, Plus, Star } from 'lucide-react';
import { CATEGORY_LABELS, getUi } from '../i18n/translations';
import { Language, Product } from '../types';
import { formatEgp, tText } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  lang: Language;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  isWishlisted,
  onToggleWishlist,
  onQuickAdd,
  onOpenDetails,
}) => {
  const ui = getUi(lang);
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.stock <= 0) return;
    onQuickAdd(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleWishlist(product.id);
  };

  return (
    <article
      onClick={() => onOpenDetails(product)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#E5DDD3] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C9B9A6] hover:shadow-sm"
    >
      {/* Visual container (~68% of card focus) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2ECE4]">
        <ProductVisual
          frame={product.primaryVisual}
          lang={lang}
          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Subtle single text marker if New or Best Seller (no pill spam) */}
        {(product.isBestSeller || product.isNewArrival) && (
          <span className="absolute top-3 start-3 bg-[#FAF8F5]/90 px-2.5 py-1 text-[11px] font-medium text-[#1C1917] backdrop-blur-xs">
            {product.isBestSeller
              ? tText(CATEGORY_LABELS.bestsellers, lang)
              : lang === 'ar'
                ? 'جديد'
                : 'New'}
          </span>
        )}

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={ui.wishlistTitle}
          className="absolute top-3 end-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#1C1917] transition-colors hover:bg-white"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isWishlisted ? 'fill-[#B58478] text-[#B58478]' : 'text-[#44403C]'
            }`}
          />
        </button>
      </div>

      {/* Content block */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          {/* Clean unboxed metadata with typographic separator */}
          <div className="flex items-center gap-1.5 text-xs text-[#57534E]">
            <span>{tText(CATEGORY_LABELS[product.category], lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{tText(product.sizeLabel, lang)}</span>
          </div>

          <h3 className="mt-1.5 line-clamp-1 text-base font-semibold text-[#1C1917]">
            {tText(product.name, lang)}
          </h3>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#57534E]">
            {tText(product.tagline, lang)}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-[#F2ECE4]">
          {/* Rating + Price */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[15px] font-semibold text-[#1C1917] tabular-nums">
                {formatEgp(product.priceEgp, lang)}
              </span>
              {product.compareAtEgp && (
                <span className="text-xs text-[#8C847C] line-through tabular-nums">
                  {formatEgp(product.compareAtEgp, lang)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1 text-xs text-[#57534E] tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#A67C52] text-[#A67C52]" />
              <span className="font-medium text-[#1C1917]">{product.rating.toFixed(1)}</span>
              <span>({product.reviewCount})</span>
            </div>
          </div>

          {/* Quick Add CTA */}
          <button
            type="button"
            disabled={product.stock <= 0}
            onClick={handleQuickAdd}
            className={`mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              product.stock <= 0
                ? 'cursor-not-allowed bg-[#EFE8DE] text-[#8C847C]'
                : justAdded
                  ? 'bg-[#A67C52] text-white'
                  : 'bg-[#FAF8F5] border border-[#DFD5C8] text-[#1C1917] hover:border-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF8F5]'
            }`}
          >
            {product.stock <= 0 ? (
              <span>{ui.outOfStock}</span>
            ) : justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>{ui.addedFeedback}</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                <span>{ui.addToCart}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
