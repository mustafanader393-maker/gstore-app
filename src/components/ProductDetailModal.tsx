import React, { useEffect, useState } from 'react';
import { Heart, Minus, Plus, Star, X } from 'lucide-react';
import { CATEGORY_LABELS, getUi, SKIN_TYPE_LABELS } from '../i18n/translations';
import { Language, Product, ProductReview } from '../types';
import { formatDateShort, formatEgp, tText } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  lang: Language;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variantId: string, quantity: number) => void;
  onBuyNow: (product: Product, variantId: string, quantity: number) => void;
  onAddReview: (productId: string, review: Omit<ProductReview, 'id' | 'date'>) => void;
}

type DetailTab = 'description' | 'ingredients' | 'howToUse' | 'reviews';

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  lang,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onAddReview,
}) => {
  const ui = getUi(lang);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>('description');
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  useEffect(() => {
    if (product) {
      setSelectedImageIdx(0);
      setSelectedVariantId(product.variants[0]?.id || '');
      setQuantity(1);
      setActiveTab('description');
    }
  }, [product]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];
  const displayPrice = activeVariant ? activeVariant.priceEgp : product.priceEgp;
  const galleryFrames = product.gallery.length > 0 ? product.gallery : [product.primaryVisual];
  const currentFrame = galleryFrames[selectedImageIdx] || galleryFrames[0];

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewText.trim()) return;
    onAddReview(product.id, {
      author: reviewAuthor.trim(),
      rating: reviewRating,
      verifiedSkinType: product.skinTypes[0] || 'all',
      comment: {
        ar: reviewText.trim(),
        en: reviewText.trim(),
      },
    });
    setReviewAuthor('');
    setReviewText('');
    setReviewRating(5);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl bg-[#FAF8F5] shadow-2xl sm:rounded-2xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#E5DDD3] px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-2 text-xs text-[#57534E]">
            <span>{tText(CATEGORY_LABELS[product.category], lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{product.sku}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#1C1917] transition-colors hover:bg-[#EFE8DE]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Gallery Left */}
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E5DDD3] bg-[#F2ECE4]">
                <ProductVisual frame={currentFrame} lang={lang} className="h-full w-full" />
              </div>

              {galleryFrames.length > 1 && (
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {galleryFrames.map((frame, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      className={`aspect-[4/3] overflow-hidden rounded-lg border transition-all ${
                        selectedImageIdx === idx
                          ? 'border-[#1C1917] ring-1 ring-[#1C1917]'
                          : 'border-[#E5DDD3] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <ProductVisual frame={frame} lang={lang} compact className="h-full w-full" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sticky Purchase Module Right */}
            <div className="flex flex-col lg:col-span-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#1C1917] sm:text-3xl">
                    {tText(product.name, lang)}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#57534E]">
                    {tText(product.tagline, lang)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={ui.wishlistTitle}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFD5C8] bg-white hover:border-[#A67C52]"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      isWishlisted ? 'fill-[#B58478] text-[#B58478]' : 'text-[#44403C]'
                    }`}
                  />
                </button>
              </div>

              {/* Rating & Price */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DDD3] pb-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-semibold text-[#1C1917] tabular-nums">
                    {formatEgp(displayPrice, lang)}
                  </span>
                  {product.compareAtEgp && (
                    <span className="text-sm text-[#8C847C] line-through tabular-nums">
                      {formatEgp(product.compareAtEgp, lang)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-xs text-[#57534E] tabular-nums">
                  <Star className="h-4 w-4 fill-[#A67C52] text-[#A67C52]" />
                  <span className="font-semibold text-[#1C1917]">
                    {product.rating.toFixed(1)}
                  </span>
                  <span>
                    ({product.reviewCount} {ui.reviewsLabel})
                  </span>
                </div>
              </div>

              {/* Variants / Shades */}
              {product.variants.length > 0 && (
                <div className="mt-5">
                  <span className="text-xs font-semibold text-[#1C1917]">
                    {ui.selectOption}
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.variants.map((variant) => {
                      const active = variant.id === activeVariant?.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariantId(variant.id)}
                          className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                              : 'border-[#DFD5C8] bg-white text-[#1C1917] hover:border-[#A67C52]'
                          }`}
                        >
                          {variant.swatchHex && (
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-black/15"
                              style={{ backgroundColor: variant.swatchHex }}
                            />
                          )}
                          <span>{tText(variant.label, lang)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity & Purchase Buttons */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex h-11 items-center justify-between rounded-lg border border-[#DFD5C8] bg-white px-2 sm:w-32">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-md text-[#1C1917] hover:bg-[#F2ECE4]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-sm font-semibold tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(Math.max(1, product.stock), q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-md text-[#1C1917] hover:bg-[#F2ECE4]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={product.stock <= 0}
                  onClick={() => {
                    onAddToCart(product, activeVariant?.id || product.variants[0]?.id, quantity);
                    onClose();
                  }}
                  className="flex h-11 flex-1 items-center justify-center rounded-lg bg-[#1C1917] px-5 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#332E2B] disabled:opacity-50"
                >
                  {product.stock <= 0 ? ui.outOfStock : ui.addToCart}
                </button>

                <button
                  type="button"
                  disabled={product.stock <= 0}
                  onClick={() => {
                    onBuyNow(product, activeVariant?.id || product.variants[0]?.id, quantity);
                  }}
                  className="flex h-11 items-center justify-center rounded-lg border border-[#A67C52] bg-[#FAF8F5] px-5 text-sm font-medium text-[#8C6743] transition-colors hover:bg-[#A67C52] hover:text-white disabled:opacity-50"
                >
                  {ui.buyNow}
                </button>
              </div>

              {/* Detail Tabs */}
              <div className="mt-7 border-t border-[#E5DDD3] pt-5">
                <div className="flex gap-4 overflow-x-auto border-b border-[#E5DDD3] pb-2 text-xs font-medium">
                  {(
                    [
                      ['description', ui.tabDescription],
                      ['ingredients', ui.tabIngredients],
                      ['howToUse', ui.tabHowToUse],
                      ['reviews', `${ui.tabReviews} (${product.reviews.length})`],
                    ] as [DetailTab, string][]
                  ).map(([tabKey, label]) => (
                    <button
                      key={tabKey}
                      type="button"
                      onClick={() => setActiveTab(tabKey)}
                      className={`pb-2 transition-colors whitespace-nowrap shrink-0 ${
                        activeTab === tabKey
                          ? 'border-b-2 border-[#1C1917] font-semibold text-[#1C1917]'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="mt-4 text-sm leading-relaxed text-[#44403C]">
                  {activeTab === 'description' && (
                    <div>
                      <p>{tText(product.description, lang)}</p>
                      <p className="mt-3 text-xs text-[#57534E]">
                        {ui.skinTypeLabel}:{' '}
                        {product.skinTypes
                          .map((st) => tText(SKIN_TYPE_LABELS[st], lang))
                          .join(' · ')}
                      </p>
                    </div>
                  )}

                  {activeTab === 'ingredients' && <p>{tText(product.keyIngredients, lang)}</p>}

                  {activeTab === 'howToUse' && <p>{tText(product.howToUse, lang)}</p>}

                  {activeTab === 'reviews' && (
                    <div className="space-y-4">
                      {product.reviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="rounded-lg border border-[#E5DDD3] bg-white p-3.5"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-[#1C1917]">{rev.author}</span>
                            <span className="text-[#8C847C] tabular-nums">
                              {formatDateShort(rev.date, lang)}
                            </span>
                          </div>
                          <div className="mt-1 flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${
                                  i < rev.rating
                                    ? 'fill-[#A67C52] text-[#A67C52]'
                                    : 'text-[#E5DDD3]'
                                }`}
                              />
                            ))}
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#44403C]">
                            {tText(rev.comment, lang)}
                          </p>
                        </div>
                      ))}

                      <form
                        onSubmit={handleReviewSubmit}
                        className="rounded-lg border border-[#E5DDD3] bg-[#F2ECE4]/50 p-3.5 space-y-2.5"
                      >
                        <p className="text-xs font-semibold text-[#1C1917]">{ui.writeReview}</p>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            required
                            value={reviewAuthor}
                            onChange={(e) => setReviewAuthor(e.target.value)}
                            placeholder={ui.yourName}
                            className="h-9 flex-1 rounded-md border border-[#DFD5C8] bg-white px-3 text-xs focus:border-[#A67C52] focus:outline-none"
                          />
                          <select
                            value={reviewRating}
                            onChange={(e) => setReviewRating(Number(e.target.value))}
                            className="h-9 rounded-md border border-[#DFD5C8] bg-white px-2 text-xs tabular-nums focus:outline-none"
                          >
                            {[5, 4, 3, 2, 1].map((n) => (
                              <option key={n} value={n}>
                                {n} ★
                              </option>
                            ))}
                          </select>
                        </div>
                        <textarea
                          rows={2}
                          required
                          value={reviewText}
                          onChange={(e) => setReviewText(e.target.value)}
                          placeholder={ui.yourReview}
                          className="w-full rounded-md border border-[#DFD5C8] bg-white p-2.5 text-xs focus:border-[#A67C52] focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="rounded-md bg-[#1C1917] px-4 py-2 text-xs font-medium text-[#FAF8F5] hover:bg-[#332E2B]"
                        >
                          {ui.submitReview}
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
