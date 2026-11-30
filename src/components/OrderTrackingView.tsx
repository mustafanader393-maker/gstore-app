import React, { useEffect, useState } from 'react';
import { Check, Package, Search, Truck } from 'lucide-react';
import {
  getGovernorateLabel,
  getUi,
  ORDER_STATUS_LABELS,
} from '../i18n/translations';
import { Language, Order, OrderStatus } from '../types';
import {
  formatDateShort,
  formatEgp,
  normalizePhone,
  tText,
} from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface OrderTrackingViewProps {
  lang: Language;
  orders: Order[];
  initialLookupId?: string;
}

const STATUS_SEQUENCE: OrderStatus[] = [
  'confirmed',
  'preparing',
  'out_for_delivery',
  'delivered',
];

export const OrderTrackingView: React.FC<OrderTrackingViewProps> = ({
  lang,
  orders,
  initialLookupId = '',
}) => {
  const ui = getUi(lang);
  const [query, setQuery] = useState(initialLookupId || orders[0]?.id || 'GST-1042');
  const [submittedQuery, setSubmittedQuery] = useState(
    initialLookupId || orders[0]?.id || 'GST-1042'
  );

  useEffect(() => {
    if (initialLookupId) {
      setQuery(initialLookupId);
      setSubmittedQuery(initialLookupId);
    }
  }, [initialLookupId]);

  const cleanQuery = submittedQuery.trim().replace(/^#/, '').toLowerCase();
  const cleanPhoneQuery = normalizePhone(submittedQuery);

  const matchedOrder = orders.find((o) => {
    const idMatch = o.id.toLowerCase() === cleanQuery;
    const phoneMatch =
      cleanPhoneQuery.length >= 6 &&
      (normalizePhone(o.customer.phone).includes(cleanPhoneQuery) ||
        (o.customer.altPhone &&
          normalizePhone(o.customer.altPhone).includes(cleanPhoneQuery)));
    return idMatch || phoneMatch;
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(query);
  };

  const currentStepIndex = matchedOrder
    ? STATUS_SEQUENCE.indexOf(matchedOrder.status)
    : -1;

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="text-center">
        <h1 className="font-editorial text-3xl font-semibold text-[#1C1917] sm:text-4xl">
          {ui.trackingTitle}
        </h1>
        <p className="mt-2 text-sm text-[#57534E]">{ui.trackingSub}</p>
      </div>

      {/* Search Form */}
      <form
        onSubmit={handleSearch}
        className="mx-auto mt-7 flex max-w-xl gap-2"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#8C847C]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ui.trackingPlaceholder}
            className="h-11 w-full rounded-lg border border-[#DFD5C8] bg-white ps-10 pe-3 text-sm text-[#1C1917] focus:border-[#A67C52] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="h-11 rounded-lg bg-[#1C1917] px-6 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#332E2B] whitespace-nowrap"
        >
          {ui.trackingBtn}
        </button>
      </form>

      {/* Quick sample links */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-[#57534E]">
        <span>{ui.quickSampleOrders}</span>
        {orders.slice(0, 4).map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => {
              setQuery(o.id);
              setSubmittedQuery(o.id);
            }}
            className={`font-medium tabular-nums underline-offset-4 transition-colors hover:text-[#1C1917] hover:underline ${
              matchedOrder?.id === o.id ? 'text-[#A67C52] underline' : 'text-[#44403C]'
            }`}
          >
            #{o.id}
          </button>
        ))}
      </div>

      {/* Results */}
      {!matchedOrder ? (
        <div className="mt-10 rounded-xl border border-[#E5DDD3] bg-white p-10 text-center text-sm text-[#57534E]">
          {ui.trackingNotFound}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-[#E5DDD3] bg-white p-6 sm:p-8">
          {/* Header metadata */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DDD3] pb-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#57534E]">
                <span className="font-semibold text-[#1C1917] tabular-nums">
                  #{matchedOrder.id}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {formatDateShort(matchedOrder.createdAt, lang)}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {matchedOrder.paymentMethod === 'cod' ? ui.codLabel : ui.cardLabel}
                </span>
              </div>
              <h2 className="mt-1.5 text-lg font-semibold text-[#1C1917]">
                {ORDER_STATUS_LABELS[matchedOrder.status][lang]}
              </h2>
            </div>

            <div className="text-end">
              <p className="text-xs text-[#57534E]">{ui.total}</p>
              <p className="text-lg font-semibold text-[#1C1917] tabular-nums">
                {formatEgp(matchedOrder.totalEgp, lang)}
              </p>
            </div>
          </div>

          {/* 4-Step Visual Progression */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-4">
            {STATUS_SEQUENCE.map((step, idx) => {
              const completed = idx <= currentStepIndex;
              const active = idx === currentStepIndex;
              const info = ORDER_STATUS_LABELS[step];
              return (
                <div
                  key={step}
                  className={`relative flex flex-col rounded-xl border p-4 transition-colors ${
                    active
                      ? 'border-[#A67C52] bg-[#FAF8F5]'
                      : completed
                        ? 'border-[#DFD5C8] bg-[#FAF8F5]/60'
                        : 'border-[#EFE8DE] bg-white opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold tabular-nums ${
                        completed
                          ? 'bg-[#1C1917] text-[#FAF8F5]'
                          : 'bg-[#F2ECE4] text-[#8C847C]'
                      }`}
                    >
                      {completed ? (
                        step === 'out_for_delivery' && active ? (
                          <Truck className="h-3.5 w-3.5" />
                        ) : (
                          <Check className="h-3.5 w-3.5" />
                        )
                      ) : (
                        idx + 1
                      )}
                    </span>
                    <span className="text-[11px] text-[#8C847C] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xs font-semibold text-[#1C1917]">
                    {info[lang]}
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#57534E]">
                    {lang === 'ar' ? info.descAr : info.descEn}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Items & Address */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E5DDD3] pt-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="flex items-center gap-2 text-xs font-semibold text-[#1C1917]">
                <Package className="h-4 w-4 text-[#8C6743]" />
                <span>{ui.orderItemsLabel}</span>
              </h3>
              <div className="mt-3 divide-y divide-[#F2ECE4]">
                {matchedOrder.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 py-3">
                    <ProductVisual
                      frame={item.visual}
                      lang={lang}
                      compact
                      className="h-12 w-12 shrink-0 rounded-md border border-[#E5DDD3]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#1C1917]">
                        {tText(item.name, lang)}
                      </p>
                      <p className="text-[11px] text-[#57534E]">
                        {tText(item.variantLabel, lang)} × {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#1C1917] tabular-nums">
                      {formatEgp(item.priceEgp * item.quantity, lang)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#FAF8F5] p-4 md:col-span-5 text-xs space-y-2">
              <h3 className="font-semibold text-[#1C1917]">
                {ui.deliveryDetailsLabel}
              </h3>
              <p className="text-[#1C1917]">{matchedOrder.customer.fullName}</p>
              <p className="text-[#57534E] tabular-nums" dir="ltr">
                {matchedOrder.customer.countryCode} {matchedOrder.customer.phone}
              </p>
              <p className="text-[#57534E]">
                {getGovernorateLabel(matchedOrder.customer.governorate, lang)}
              </p>
              <p className="leading-relaxed text-[#44403C]">
                {matchedOrder.customer.streetAddress}
              </p>
              {matchedOrder.customer.notes && (
                <p className="border-t border-[#E5DDD3] pt-2 text-[#57534E]">
                  {matchedOrder.customer.notes}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
