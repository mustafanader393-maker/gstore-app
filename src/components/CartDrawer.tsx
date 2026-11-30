import React, { useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD_EGP,
  getUi,
  PROMO_CODES,
  STANDARD_SHIPPING_EGP,
} from '../i18n/translations';
import { CartItem, Language, Product } from '../types';
import { formatEgp, tText } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  lang: Language;
  items: CartItem[];
  products: Product[];
  promoCode: string;
  onApplyPromo: (code: string) => void;
  onClose: () => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onProceedCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  lang,
  items,
  products,
  promoCode,
  onApplyPromo,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedCheckout,
}) => {
  const ui = getUi(lang);
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoStatus, setPromoStatus] = useState<'idle' | 'applied' | 'invalid'>(
    promoCode ? 'applied' : 'idle'
  );

  if (!isOpen) return null;

  const resolvedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant =
        product.variants.find((v) => v.id === item.variantId) || product.variants[0];
      const unitPrice = variant ? variant.priceEgp : product.priceEgp;
      return {
        ...item,
        product,
        variant,
        unitPrice,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = resolvedItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const activePromo = promoCode ? PROMO_CODES[promoCode.toUpperCase()] : undefined;
  const discount = activePromo
    ? Math.round((subtotal * activePromo.discountPercent) / 100)
    : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const qualifiesFreeShipping =
    subtotal >= FREE_SHIPPING_THRESHOLD_EGP || Boolean(activePromo?.freeShipping);
  const shipping = resolvedItems.length === 0 ? 0 : qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_EGP;
  const total = afterDiscount + shipping;

  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD_EGP) * 100)
  );
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD_EGP - subtotal);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromo('');
      setPromoStatus('idle');
      return;
    }
    if (PROMO_CODES[cleaned]) {
      onApplyPromo(cleaned);
      setPromoStatus('applied');
    } else {
      setPromoStatus('invalid');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xs"
        onClick={onClose}
      />

      <aside
        className={`relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl ${
          lang === 'ar' ? 'me-auto' : 'ms-auto'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5DDD3] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#1C1917]" />
            <h2 className="text-base font-semibold text-[#1C1917]">{ui.cartTitle}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#1C1917] hover:bg-[#EFE8DE]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping progress bar */}
        <div className="border-b border-[#E5DDD3] bg-[#F2ECE4]/70 px-5 py-3">
          <p className="text-xs font-medium text-[#44403C]">
            {qualifiesFreeShipping ? (
              ui.freeShippingAchieved
            ) : (
              <>
                {ui.freeShippingRemainingPrefix}{' '}
                <span className="font-semibold text-[#1C1917] tabular-nums">
                  {formatEgp(remainingForFree, lang)}
                </span>{' '}
                {ui.freeShippingRemainingSuffix}
              </>
            )}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DFD5C8]">
            <div
              className="h-full rounded-full bg-[#A67C52] transition-all duration-300"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {resolvedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFE8DE] text-[#8C6743]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-[#1C1917]">
                {ui.emptyCartTitle}
              </h3>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#57534E]">
                {ui.emptyCartSub}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-lg bg-[#1C1917] px-5 py-2.5 text-xs font-medium text-[#FAF8F5]"
              >
                {ui.continueShopping}
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E5DDD3]">
              {resolvedItems.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex gap-3.5 py-4 first:pt-1"
                >
                  <ProductVisual
                    frame={item.product.primaryVisual}
                    lang={lang}
                    compact
                    className="h-20 w-20 shrink-0 rounded-lg border border-[#E5DDD3]"
                  />

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-[#1C1917]">
                          {tText(item.product.name, lang)}
                        </h3>
                        {item.variant && (
                          <p className="mt-0.5 text-xs text-[#57534E]">
                            {tText(item.variant.label, lang)}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.variantId)}
                        aria-label={ui.remove}
                        className="text-[#8C847C] transition-colors hover:text-[#1C1917]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex h-8 items-center rounded-md border border-[#DFD5C8] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.variantId, -1)}
                          aria-label="Decrease"
                          className="flex h-full w-7 items-center justify-center text-[#1C1917] hover:bg-[#F2ECE4]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.variantId, 1)}
                          aria-label="Increase"
                          className="flex h-full w-7 items-center justify-center text-[#1C1917] hover:bg-[#F2ECE4]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#1C1917] tabular-nums">
                        {formatEgp(item.unitPrice * item.quantity, lang)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer totals + promo + checkout */}
        {resolvedItems.length > 0 && (
          <div className="border-t border-[#E5DDD3] bg-white p-5 space-y-4">
            <form onSubmit={handlePromoSubmit} className="space-y-1.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder={ui.promoPlaceholder}
                  className="h-10 flex-1 rounded-lg border border-[#DFD5C8] bg-[#FAF8F5] px-3 text-xs text-[#1C1917] placeholder:text-[#8C847C] focus:border-[#A67C52] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-10 rounded-lg border border-[#1C1917] px-4 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-white"
                >
                  {ui.applyPromo}
                </button>
              </div>
              {promoStatus === 'applied' && (
                <p className="text-[11px] font-medium text-[#8C6743]">
                  {ui.promoApplied} ({promoCode})
                </p>
              )}
              {promoStatus === 'invalid' && (
                <p className="text-[11px] text-[#B91C1C]">{ui.promoInvalid}</p>
              )}
            </form>

            <div className="space-y-2 border-t border-[#F2ECE4] pt-3 text-xs">
              <div className="flex justify-between text-[#57534E]">
                <span>{ui.subtotal}</span>
                <span className="font-medium text-[#1C1917] tabular-nums">
                  {formatEgp(subtotal, lang)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#8C6743]">
                  <span>{ui.discount}</span>
                  <span className="font-medium tabular-nums">
                    -{formatEgp(discount, lang)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#57534E]">
                <span>{ui.shipping}</span>
                <span className="font-medium text-[#1C1917] tabular-nums">
                  {shipping === 0 ? ui.shippingFree : formatEgp(shipping, lang)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E5DDD3] pt-2.5 text-sm font-semibold text-[#1C1917]">
                <span>{ui.total}</span>
                <span className="tabular-nums">{formatEgp(total, lang)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedCheckout}
              className="w-full rounded-lg bg-[#1C1917] py-3.5 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#332E2B]"
            >
              {ui.proceedCheckout}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
