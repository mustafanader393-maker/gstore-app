import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD_EGP,
  getGovernorateLabel,
  getUi,
  GOVERNORATES,
  PROMO_CODES,
  STANDARD_SHIPPING_EGP,
} from '../i18n/translations';
import {
  CartItem,
  Language,
  Order,
  OrderCustomer,
  PaymentMethod,
  Product,
} from '../types';
import { formatEgp, tText, validateEgyptPhone } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface CheckoutViewProps {
  lang: Language;
  items: CartItem[];
  products: Product[];
  promoCode: string;
  onPlaceOrder: (
    customer: OrderCustomer,
    paymentMethod: PaymentMethod
  ) => Order;
  onBackToStore: () => void;
  onTrackOrder: (orderId: string) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  lang,
  items,
  products,
  promoCode,
  onPlaceOrder,
  onBackToStore,
  onTrackOrder,
}) => {
  const ui = getUi(lang);
  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;

  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState('+20');
  const [phone, setPhone] = useState('');
  const [altPhone, setAltPhone] = useState('');
  const [governorate, setGovernorate] = useState('cairo');
  const [streetAddress, setStreetAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');

  // Card UI fields (validated only if Card is chosen, never persisted)
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const resolvedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant =
        product.variants.find((v) => v.id === item.variantId) || product.variants[0];
      const unitPrice = variant ? variant.priceEgp : product.priceEgp;
      return { ...item, product, variant, unitPrice };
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
  const qualifiesFree =
    subtotal >= FREE_SHIPPING_THRESHOLD_EGP || Boolean(activePromo?.freeShipping);
  const shipping = resolvedItems.length === 0 ? 0 : qualifiesFree ? 0 : STANDARD_SHIPPING_EGP;
  const total = afterDiscount + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim()) {
      setErrorMsg(ui.validationNameRequired);
      return;
    }
    if (!validateEgyptPhone(countryCode, phone)) {
      setErrorMsg(ui.validationPhoneInvalid);
      return;
    }
    if (streetAddress.trim().length < 8) {
      setErrorMsg(ui.validationAddressRequired);
      return;
    }
    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\s+/g, '');
      if (digits.length < 12 || !cardExpiry.trim() || cardCvv.trim().length < 3) {
        setErrorMsg(ui.validationCardInvalid);
        return;
      }
    }

    const order = onPlaceOrder(
      {
        fullName: fullName.trim(),
        countryCode,
        phone: phone.trim(),
        altPhone: altPhone.trim() || undefined,
        governorate,
        streetAddress: streetAddress.trim(),
        notes: notes.trim() || undefined,
      },
      paymentMethod
    );
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="rounded-2xl border border-[#E5DDD3] bg-white p-6 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFE8DE] text-[#8C6743]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h1 className="mt-4 font-editorial text-3xl font-semibold text-[#1C1917]">
              {ui.orderConfirmedTitle}
            </h1>
            <p className="mt-2 text-sm text-[#57534E]">{ui.orderConfirmedSub}</p>
            <div className="mt-3 rounded-lg border border-[#DFD5C8] bg-[#FAF8F5] px-5 py-2.5 text-lg font-semibold tracking-wider text-[#1C1917] tabular-nums">
              #{confirmedOrder.id}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E5DDD3] pt-6 sm:grid-cols-2 text-xs">
            <div>
              <p className="font-semibold text-[#1C1917]">{ui.deliveryDetailsLabel}</p>
              <p className="mt-1.5 text-[#44403C]">{confirmedOrder.customer.fullName}</p>
              <p className="mt-1 text-[#57534E] tabular-nums" dir="ltr">
                {confirmedOrder.customer.countryCode} {confirmedOrder.customer.phone}
              </p>
              <p className="mt-1 text-[#57534E]">
                {getGovernorateLabel(confirmedOrder.customer.governorate, lang)} ·{' '}
                {confirmedOrder.customer.streetAddress}
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#1C1917]">{ui.orderSummaryTitle}</p>
              <p className="mt-1.5 text-[#57534E]">
                {confirmedOrder.paymentMethod === 'cod' ? ui.codLabel : ui.cardLabel}
              </p>
              <p className="mt-2 text-base font-semibold text-[#1C1917] tabular-nums">
                {ui.total}: {formatEgp(confirmedOrder.totalEgp, lang)}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => onTrackOrder(confirmedOrder.id)}
              className="rounded-lg bg-[#1C1917] px-6 py-3 text-sm font-medium text-[#FAF8F5] hover:bg-[#332E2B]"
            >
              {ui.trackOrderNow}
            </button>
            <button
              type="button"
              onClick={onBackToStore}
              className="rounded-lg border border-[#DFD5C8] px-6 py-3 text-sm font-medium text-[#1C1917] hover:border-[#A67C52]"
            >
              {ui.continueShopping}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <button
        type="button"
        onClick={onBackToStore}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#57534E] hover:text-[#1C1917]"
      >
        <BackArrow className="h-4 w-4" />
        <span>{ui.backToStore}</span>
      </button>

      <h1 className="mt-4 font-editorial text-3xl font-semibold text-[#1C1917]">
        {ui.checkoutTitle}
      </h1>

      {resolvedItems.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[#E5DDD3] bg-white p-10 text-center">
          <p className="text-sm text-[#57534E]">{ui.emptyCartTitle}</p>
          <button
            type="button"
            onClick={onBackToStore}
            className="mt-4 rounded-lg bg-[#1C1917] px-5 py-2.5 text-xs font-medium text-[#FAF8F5]"
          >
            {ui.continueShopping}
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Left Form */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-xl border border-[#E5DDD3] bg-white p-5 sm:p-7 space-y-5">
              <h2 className="text-base font-semibold text-[#1C1917]">
                {ui.customerInfoTitle}
              </h2>

              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {ui.fullNameLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={ui.fullNamePlaceholder}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#DFD5C8] bg-[#FAF8F5] px-3.5 text-sm text-[#1C1917] focus:border-[#A67C52] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#44403C]">
                    {ui.primaryPhoneLabel} *
                  </label>
                  <div className="mt-1.5 flex" dir="ltr">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="h-11 rounded-s-lg border border-e-0 border-[#DFD5C8] bg-[#F2ECE4] px-2.5 text-xs font-medium text-[#1C1917] tabular-nums focus:outline-none"
                    >
                      <option value="+20">🇪🇬 +20</option>
                      <option value="+966">🇸🇦 +966</option>
                      <option value="+971">🇦🇪 +971</option>
                    </select>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={ui.primaryPhonePlaceholder}
                      className="h-11 flex-1 rounded-e-lg border border-[#DFD5C8] bg-[#FAF8F5] px-3 text-sm text-[#1C1917] tabular-nums focus:border-[#A67C52] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#44403C]">
                    {ui.altPhoneLabel}
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={altPhone}
                    onChange={(e) => setAltPhone(e.target.value)}
                    placeholder={ui.altPhonePlaceholder}
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#DFD5C8] bg-[#FAF8F5] px-3.5 text-sm text-[#1C1917] tabular-nums focus:border-[#A67C52] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {ui.governorateLabel} *
                </label>
                <select
                  value={governorate}
                  onChange={(e) => setGovernorate(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#DFD5C8] bg-[#FAF8F5] px-3.5 text-sm text-[#1C1917] focus:border-[#A67C52] focus:bg-white focus:outline-none"
                >
                  {GOVERNORATES.map((gov) => (
                    <option key={gov.id} value={gov.id}>
                      {gov[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {ui.streetAddressLabel} *
                </label>
                <textarea
                  rows={3}
                  required
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  placeholder={ui.streetAddressPlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-[#DFD5C8] bg-[#FAF8F5] p-3.5 text-sm text-[#1C1917] focus:border-[#A67C52] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {ui.deliveryNotesLabel}
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={ui.deliveryNotesPlaceholder}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#DFD5C8] bg-[#FAF8F5] px-3.5 text-sm text-[#1C1917] focus:border-[#A67C52] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-xl border border-[#E5DDD3] bg-white p-5 sm:p-7 space-y-4">
              <h2 className="text-base font-semibold text-[#1C1917]">
                {ui.paymentMethodTitle}
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-start transition-colors ${
                    paymentMethod === 'cod'
                      ? 'border-[#1C1917] bg-[#FAF8F5] ring-1 ring-[#1C1917]'
                      : 'border-[#E5DDD3] hover:border-[#A67C52]'
                  }`}
                >
                  <Banknote className="mt-0.5 h-5 w-5 text-[#8C6743] shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-[#1C1917]">{ui.codLabel}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                      {ui.codDesc}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-start transition-colors ${
                    paymentMethod === 'card'
                      ? 'border-[#1C1917] bg-[#FAF8F5] ring-1 ring-[#1C1917]'
                      : 'border-[#E5DDD3] hover:border-[#A67C52]'
                  }`}
                >
                  <CreditCard className="mt-0.5 h-5 w-5 text-[#8C6743] shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-[#1C1917]">{ui.cardLabel}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                      {ui.cardDesc}
                    </p>
                  </div>
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-[#E5DDD3] bg-[#FAF8F5] p-4 sm:grid-cols-6">
                  <div className="sm:col-span-6">
                    <label className="block text-xs font-medium text-[#44403C]">
                      {ui.cardNumberLabel}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4111 •••• •••• 1111"
                      className="mt-1 h-10 w-full rounded-md border border-[#DFD5C8] bg-white px-3 text-sm tabular-nums focus:border-[#A67C52] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-xs font-medium text-[#44403C]">
                      {ui.cardExpiryLabel}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      maxLength={5}
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="08/29"
                      className="mt-1 h-10 w-full rounded-md border border-[#DFD5C8] bg-white px-3 text-sm tabular-nums focus:border-[#A67C52] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-xs font-medium text-[#44403C]">
                      {ui.cardCvvLabel}
                    </label>
                    <input
                      type="password"
                      dir="ltr"
                      maxLength={4}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      placeholder="•••"
                      className="mt-1 h-10 w-full rounded-md border border-[#DFD5C8] bg-white px-3 text-sm tabular-nums focus:border-[#A67C52] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg border border-[#DC2626]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
              >
                {errorMsg}
              </div>
            )}
          </div>

          {/* Right Live Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-xl border border-[#E5DDD3] bg-white p-5 sm:p-6">
              <h2 className="text-base font-semibold text-[#1C1917]">
                {ui.orderSummaryTitle}
              </h2>

              <div className="mt-4 divide-y divide-[#F2ECE4]">
                {resolvedItems.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}`}
                    className="flex items-center gap-3 py-3"
                  >
                    <ProductVisual
                      frame={item.product.primaryVisual}
                      lang={lang}
                      compact
                      className="h-14 w-14 shrink-0 rounded-md border border-[#E5DDD3]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#1C1917]">
                        {tText(item.product.name, lang)}
                      </p>
                      <p className="text-[11px] text-[#57534E]">
                        {item.variant ? tText(item.variant.label, lang) : ''} × {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#1C1917] tabular-nums">
                      {formatEgp(item.unitPrice * item.quantity, lang)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2 border-t border-[#E5DDD3] pt-4 text-xs">
                <div className="flex justify-between text-[#57534E]">
                  <span>{ui.subtotal}</span>
                  <span className="font-medium text-[#1C1917] tabular-nums">
                    {formatEgp(subtotal, lang)}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#8C6743]">
                    <span>{ui.discount} ({promoCode})</span>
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
                <div className="flex justify-between border-t border-[#E5DDD3] pt-3 text-base font-semibold text-[#1C1917]">
                  <span>{ui.total}</span>
                  <span className="tabular-nums">{formatEgp(total, lang)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-lg bg-[#1C1917] py-3.5 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#332E2B]"
              >
                {ui.placeOrderBtn}
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-[#57534E]">
                <ShieldCheck className="h-4 w-4 text-[#8C6743]" />
                <span>
                  {lang === 'ar'
                    ? 'ضمان الأصالة والاستبدال المجاني خلال ١٤ يوماً'
                    : '100% Authentic · 14-Day Easy Exchange Guarantee'}
                </span>
              </div>
            </div>
          </div>
        </form>
      )}
    </section>
  );
};
