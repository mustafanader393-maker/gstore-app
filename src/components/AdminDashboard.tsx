import React, { useState } from 'react';
import { Edit2, Eye, Plus, Trash2, X } from 'lucide-react';
import { STUDIO_IMAGE_PRESETS } from '../data/seedData';
import {
  CATEGORY_LABELS,
  CONCERN_ITEMS,
  getGovernorateLabel,
  getUi,
  ORDER_STATUS_LABELS,
  SKIN_TYPE_LABELS,
} from '../i18n/translations';
import {
  GalleryFrame,
  Language,
  Order,
  OrderStatus,
  Product,
  ProductCategory,
  SkinConcern,
  SkinType,
} from '../types';
import { formatDateShort, formatEgp, formatNumber, tText } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface AdminDashboardProps {
  lang: Language;
  orders: Order[];
  products: Product[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
}

type AdminTab = 'orders' | 'products';

const VISUAL_PRESETS: { key: string; labelAr: string; labelEn: string; frame: GalleryFrame }[] = [
  {
    key: 'hyaluronic',
    labelAr: 'سيروم زجاجي مصنفر',
    labelEn: 'Frosted Serum Bottle',
    frame: {
      type: 'image',
      src: STUDIO_IMAGE_PRESETS.hyaluronic,
      alt: { ar: 'سيروم فاخر', en: 'Luxury Serum' },
    },
  },
  {
    key: 'cream',
    labelAr: 'عبوة كريم سيراميك',
    labelEn: 'Ceramic Cream Jar',
    frame: {
      type: 'image',
      src: STUDIO_IMAGE_PRESETS.velvetCream,
      alt: { ar: 'كريم مرطب', en: 'Moisturizer Cream' },
    },
  },
  {
    key: 'oil',
    labelAr: 'زيت عنبر نباتي',
    labelEn: 'Amber Botanical Oil',
    frame: {
      type: 'image',
      src: STUDIO_IMAGE_PRESETS.radianceOil,
      alt: { ar: 'زيت نباتي', en: 'Botanical Oil' },
    },
  },
  {
    key: 'tint',
    labelAr: 'تنت مكياج ساتان',
    labelEn: 'Satin Cosmetic Tint',
    frame: {
      type: 'image',
      src: STUDIO_IMAGE_PRESETS.satinTint,
      alt: { ar: 'تنت ساتان', en: 'Satin Tint' },
    },
  },
  {
    key: 'set',
    labelAr: 'مجموعة هدايا فاخرة',
    labelEn: 'Luxury Ritual Set',
    frame: {
      type: 'image',
      src: STUDIO_IMAGE_PRESETS.ritualSet,
      alt: { ar: 'مجموعة عناية', en: 'Skincare Set' },
    },
  },
  {
    key: 'cleanser',
    labelAr: 'غسول بمضخة استوديو',
    labelEn: 'Studio Pump Cleanser',
    frame: {
      type: 'studio',
      variant: 'milk-cleanser',
      alt: { ar: 'غسول نباتي', en: 'Milk Cleanser' },
    },
  },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  lang,
  orders,
  products,
  onUpdateOrderStatus,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
}) => {
  const ui = getUi(lang);
  const [activeTab, setActiveTab] = useState<AdminTab>('orders');
  const [inspectedOrder, setInspectedOrder] = useState<Order | null>(null);

  // Product Form Modal state
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [taglineAr, setTaglineAr] = useState('');
  const [taglineEn, setTaglineEn] = useState('');
  const [category, setCategory] = useState<ProductCategory>('skincare');
  const [skinType, setSkinType] = useState<SkinType>('all');
  const [concern, setConcern] = useState<SkinConcern>('hydration');
  const [priceEgp, setPriceEgp] = useState(1100);
  const [stock, setStock] = useState(25);
  const [sizeEn, setSizeEn] = useState('30ml');
  const [descAr, setDescAr] = useState('');
  const [descEn, setDescEn] = useState('');
  const [visualKey, setVisualKey] = useState('hyaluronic');

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalEgp, 0);
  const pendingOrders = orders.filter((o) => o.status !== 'delivered').length;

  const openNewProductModal = () => {
    setEditingProduct(null);
    setNameAr('');
    setNameEn('');
    setTaglineAr('تركيبة نقية متوازنة للعناية اليومية');
    setTaglineEn('Balanced clean formulation for daily ritual');
    setCategory('skincare');
    setSkinType('all');
    setConcern('hydration');
    setPriceEgp(1150);
    setStock(20);
    setSizeEn('30ml');
    setDescAr('تركيبة غنية بالمستخلصات النباتية النقية ومختبرة من أطباء الجلدية.');
    setDescEn('Botanical active formulation crafted for daily skin balance.');
    setVisualKey('hyaluronic');
    setProductModalOpen(true);
  };

  const openEditProductModal = (p: Product) => {
    setEditingProduct(p);
    setNameAr(p.name.ar);
    setNameEn(p.name.en);
    setTaglineAr(p.tagline.ar);
    setTaglineEn(p.tagline.en);
    setCategory(p.category);
    setSkinType(p.skinTypes[0] || 'all');
    setConcern(p.concerns[0] || 'hydration');
    setPriceEgp(p.priceEgp);
    setStock(p.stock);
    setSizeEn(p.sizeLabel.en);
    setDescAr(p.description.ar);
    setDescEn(p.description.en);
    setVisualKey('hyaluronic');
    setProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const preset = VISUAL_PRESETS.find((v) => v.key === visualKey) || VISUAL_PRESETS[0];

    if (editingProduct) {
      const updated: Product = {
        ...editingProduct,
        name: { ar: nameAr || nameEn, en: nameEn || nameAr },
        tagline: { ar: taglineAr, en: taglineEn },
        category,
        skinTypes: [skinType],
        concerns: [concern],
        priceEgp: Number(priceEgp),
        stock: Number(stock),
        sizeLabel: { ar: sizeEn, en: sizeEn },
        description: { ar: descAr, en: descEn },
        variants: editingProduct.variants.map((v, i) =>
          i === 0 ? { ...v, priceEgp: Number(priceEgp) } : v
        ),
      };
      onUpdateProduct(updated);
    } else {
      const id = `gst-custom-${Date.now()}`;
      const newProduct: Product = {
        id,
        sku: `GST-${Math.floor(100 + Math.random() * 899)}`,
        name: { ar: nameAr || nameEn, en: nameEn || nameAr },
        tagline: { ar: taglineAr, en: taglineEn },
        category,
        skinTypes: [skinType],
        concerns: [concern],
        priceEgp: Number(priceEgp),
        sizeLabel: { ar: sizeEn, en: sizeEn },
        stock: Number(stock),
        rating: 5.0,
        reviewCount: 1,
        isNewArrival: true,
        primaryVisual: preset.frame,
        gallery: [preset.frame],
        variants: [
          {
            id: `${id}-std`,
            label: { ar: sizeEn, en: sizeEn },
            priceEgp: Number(priceEgp),
          },
        ],
        description: { ar: descAr, en: descEn },
        keyIngredients: {
          ar: 'مستخلصات نباتية نقية، بانثينول B5، سيراميد مرطب.',
          en: 'Clean Botanical Extracts, Pro-Vitamin B5, Barrier Ceramides.',
        },
        howToUse: {
          ar: 'يُطبق صباحاً ومساءً على بشرة نظيفة.',
          en: 'Apply morning and evening onto clean skin.',
        },
        reviews: [],
      };
      onAddProduct(newProduct);
    }
    setProductModalOpen(false);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col gap-4 border-b border-[#E5DDD3] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-editorial text-3xl font-semibold text-[#1C1917]">
            {ui.adminTitle}
          </h1>
          <p className="mt-1 text-sm text-[#57534E]">{ui.adminSub}</p>
        </div>

        {/* Segmented Tab Switcher */}
        <div className="flex items-center gap-1 rounded-lg bg-[#EFE8DE] p-1 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'orders'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            {ui.adminTabOrders} ({formatNumber(orders.length, lang)})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'products'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            {ui.adminTabProducts} ({formatNumber(products.length, lang)})
          </button>
        </div>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E5DDD3] bg-white p-5">
          <p className="text-xs text-[#57534E]">{ui.kpiTotalOrders}</p>
          <p className="mt-2 text-2xl font-semibold text-[#1C1917] tabular-nums">
            {formatNumber(orders.length, lang)}
          </p>
        </div>
        <div className="rounded-xl border border-[#E5DDD3] bg-white p-5">
          <p className="text-xs text-[#57534E]">{ui.kpiRevenue}</p>
          <p className="mt-2 text-2xl font-semibold text-[#1C1917] tabular-nums">
            {formatEgp(totalRevenue, lang)}
          </p>
        </div>
        <div className="rounded-xl border border-[#E5DDD3] bg-white p-5">
          <p className="text-xs text-[#57534E]">{ui.kpiActiveProducts}</p>
          <p className="mt-2 text-2xl font-semibold text-[#1C1917] tabular-nums">
            {formatNumber(products.length, lang)}
          </p>
        </div>
        <div className="rounded-xl border border-[#E5DDD3] bg-white p-5">
          <p className="text-xs text-[#57534E]">{ui.kpiPendingOrders}</p>
          <p className="mt-2 text-2xl font-semibold text-[#A67C52] tabular-nums">
            {formatNumber(pendingOrders, lang)}
          </p>
        </div>
      </div>

      {/* Orders Management Table */}
      {activeTab === 'orders' && (
        <div className="mt-8 overflow-hidden rounded-xl border border-[#E5DDD3] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="border-b border-[#E5DDD3] bg-[#FAF8F5] text-[#57534E]">
                <tr>
                  <th className="px-4 py-3.5 text-start font-medium">ID</th>
                  <th className="px-4 py-3.5 text-start font-medium">{ui.customerLabel}</th>
                  <th className="px-4 py-3.5 text-start font-medium">{ui.governorateLabel}</th>
                  <th className="px-4 py-3.5 text-start font-medium">{ui.dateLabel}</th>
                  <th className="px-4 py-3.5 text-start font-medium">{ui.amountLabel}</th>
                  <th className="px-4 py-3.5 text-start font-medium">{ui.statusLabel}</th>
                  <th className="px-4 py-3.5 text-end font-medium">{ui.inspectOrder}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2ECE4]">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#FAF8F5]/70">
                    <td className="px-4 py-3.5 font-semibold text-[#1C1917] tabular-nums whitespace-nowrap">
                      #{order.id}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-[#1C1917]">{order.customer.fullName}</p>
                      <p className="text-[11px] text-[#57534E] tabular-nums" dir="ltr">
                        {order.customer.countryCode} {order.customer.phone}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-[#44403C]">
                      {getGovernorateLabel(order.customer.governorate, lang)}
                    </td>
                    <td className="px-4 py-3.5 text-[#57534E] tabular-nums whitespace-nowrap">
                      {formatDateShort(order.createdAt, lang)}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#1C1917] tabular-nums whitespace-nowrap">
                      {formatEgp(order.totalEgp, lang)}
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          onUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                        }
                        className="h-8 rounded-md border border-[#DFD5C8] bg-[#FAF8F5] px-2 text-xs font-medium text-[#1C1917] focus:border-[#A67C52] focus:outline-none"
                      >
                        {(Object.keys(ORDER_STATUS_LABELS) as OrderStatus[]).map((st) => (
                          <option key={st} value={st}>
                            {ORDER_STATUS_LABELS[st][lang]}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3.5 text-end">
                      <button
                        type="button"
                        onClick={() => setInspectedOrder(order)}
                        className="inline-flex items-center gap-1 rounded-md border border-[#DFD5C8] px-2.5 py-1.5 text-xs font-medium text-[#1C1917] hover:border-[#A67C52]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{ui.inspectOrder}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Product Management */}
      {activeTab === 'products' && (
        <div className="mt-8 space-y-5">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={openNewProductModal}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1C1917] px-4 py-2.5 text-xs font-medium text-[#FAF8F5] hover:bg-[#332E2B]"
            >
              <Plus className="h-4 w-4" />
              <span>{ui.addProductBtn}</span>
            </button>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E5DDD3] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-start text-xs">
                <thead className="border-b border-[#E5DDD3] bg-[#FAF8F5] text-[#57534E]">
                  <tr>
                    <th className="px-4 py-3.5 text-start font-medium">SKU</th>
                    <th className="px-4 py-3.5 text-start font-medium">
                      {lang === 'ar' ? 'المنتج' : 'Product'}
                    </th>
                    <th className="px-4 py-3.5 text-start font-medium">{ui.categoryLabel}</th>
                    <th className="px-4 py-3.5 text-start font-medium">
                      {lang === 'ar' ? 'السعر' : 'Price'}
                    </th>
                    <th className="px-4 py-3.5 text-start font-medium">
                      {lang === 'ar' ? 'المخزون' : 'Stock'}
                    </th>
                    <th className="px-4 py-3.5 text-end font-medium">
                      {lang === 'ar' ? 'إجراءات' : 'Actions'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2ECE4]">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-[#FAF8F5]/70">
                      <td className="px-4 py-3.5 text-[#57534E] tabular-nums whitespace-nowrap">
                        {product.sku}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <ProductVisual
                            frame={product.primaryVisual}
                            lang={lang}
                            compact
                            className="h-10 w-10 shrink-0 rounded-md border border-[#E5DDD3]"
                          />
                          <div>
                            <p className="font-semibold text-[#1C1917]">
                              {tText(product.name, lang)}
                            </p>
                            <p className="text-[11px] text-[#57534E]">
                              {tText(product.sizeLabel, lang)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-[#44403C]">
                        {tText(CATEGORY_LABELS[product.category], lang)}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-[#1C1917] tabular-nums whitespace-nowrap">
                        {formatEgp(product.priceEgp, lang)}
                      </td>
                      <td className="px-4 py-3.5 tabular-nums">
                        {formatNumber(product.stock, lang)}
                      </td>
                      <td className="px-4 py-3.5 text-end whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditProductModal(product)}
                            className="inline-flex items-center gap-1 rounded-md border border-[#DFD5C8] px-2.5 py-1.5 text-xs text-[#1C1917] hover:border-[#A67C52]"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                            <span>{ui.editBtn}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteProduct(product.id)}
                            className="inline-flex items-center gap-1 rounded-md border border-[#DFD5C8] px-2.5 py-1.5 text-xs text-[#991B1B] hover:border-[#991B1B]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>{ui.deleteBtn}</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Inspect Order Modal */}
      {inspectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setInspectedOrder(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#FAF8F5] p-6 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-[#E5DDD3] pb-3">
              <h3 className="text-base font-semibold text-[#1C1917] tabular-nums">
                #{inspectedOrder.id} · {inspectedOrder.customer.fullName}
              </h3>
              <button
                type="button"
                onClick={() => setInspectedOrder(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#EFE8DE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2 text-xs text-[#44403C]">
              <p className="tabular-nums" dir="ltr">
                {inspectedOrder.customer.countryCode} {inspectedOrder.customer.phone}
                {inspectedOrder.customer.altPhone
                  ? ` / ${inspectedOrder.customer.altPhone}`
                  : ''}
              </p>
              <p>
                <strong>{ui.governorateLabel}:</strong>{' '}
                {getGovernorateLabel(inspectedOrder.customer.governorate, lang)}
              </p>
              <p>
                <strong>{ui.deliveryDetailsLabel}:</strong>{' '}
                {inspectedOrder.customer.streetAddress}
              </p>
              {inspectedOrder.customer.notes && (
                <p>
                  <strong>{ui.deliveryNotesLabel}:</strong>{' '}
                  {inspectedOrder.customer.notes}
                </p>
              )}
            </div>

            <div className="mt-4 divide-y divide-[#E5DDD3] rounded-xl border border-[#E5DDD3] bg-white px-4">
              {inspectedOrder.items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-2.5 text-xs">
                  <div>
                    <p className="font-medium text-[#1C1917]">{tText(item.name, lang)}</p>
                    <p className="text-[11px] text-[#57534E]">
                      {tText(item.variantLabel, lang)} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-semibold tabular-nums">
                    {formatEgp(item.priceEgp * item.quantity, lang)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between text-sm font-semibold text-[#1C1917]">
              <span>{ui.total}</span>
              <span className="tabular-nums">{formatEgp(inspectedOrder.totalEgp, lang)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {productModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setProductModalOpen(false)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveProduct}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-[#FAF8F5] p-6 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#E5DDD3] pb-3">
              <h3 className="text-base font-semibold text-[#1C1917]">
                {editingProduct ? ui.editBtn : ui.addProductBtn}
              </h3>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#EFE8DE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {lang === 'ar' ? 'الاسم بالعربية' : 'Arabic Name'} *
                </label>
                <input
                  type="text"
                  required
                  value={nameAr}
                  onChange={(e) => setNameAr(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-[#DFD5C8] bg-white px-3 text-xs focus:border-[#A67C52] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {lang === 'ar' ? 'الاسم بالإنجليزية' : 'English Name'} *
                </label>
                <input
                  type="text"
                  required
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-[#DFD5C8] bg-white px-3 text-xs focus:border-[#A67C52] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {ui.categoryLabel}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ProductCategory)}
                  className="mt-1 h-10 w-full rounded-lg border border-[#DFD5C8] bg-white px-2.5 text-xs focus:outline-none"
                >
                  {(['skincare', 'makeup', 'serums', 'sets'] as ProductCategory[]).map(
                    (c) => (
                      <option key={c} value={c}>
                        {tText(CATEGORY_LABELS[c], lang)}
                      </option>
                    )
                  )}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {ui.skinTypeLabel}
                </label>
                <select
                  value={skinType}
                  onChange={(e) => setSkinType(e.target.value as SkinType)}
                  className="mt-1 h-10 w-full rounded-lg border border-[#DFD5C8] bg-white px-2.5 text-xs focus:outline-none"
                >
                  {(['all', 'oily', 'dry', 'combination', 'sensitive'] as SkinType[]).map(
                    (st) => (
                      <option key={st} value={st}>
                        {tText(SKIN_TYPE_LABELS[st], lang)}
                      </option>
                    )
                  )}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {ui.concernLabel}
                </label>
                <select
                  value={concern}
                  onChange={(e) => setConcern(e.target.value as SkinConcern)}
                  className="mt-1 h-10 w-full rounded-lg border border-[#DFD5C8] bg-white px-2.5 text-xs focus:outline-none"
                >
                  {CONCERN_ITEMS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {tText(c.title, lang)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {lang === 'ar' ? 'السعر (ج.م)' : 'Price (EGP)'} *
                </label>
                <input
                  type="number"
                  min={50}
                  required
                  value={priceEgp}
                  onChange={(e) => setPriceEgp(Number(e.target.value))}
                  className="mt-1 h-10 w-full rounded-lg border border-[#DFD5C8] bg-white px-3 text-xs tabular-nums focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {lang === 'ar' ? 'المخزون' : 'Stock'} *
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={stock}
                  onChange={(e) => setStock(Number(e.target.value))}
                  className="mt-1 h-10 w-full rounded-lg border border-[#DFD5C8] bg-white px-3 text-xs tabular-nums focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {lang === 'ar' ? 'الحجم / الوزن' : 'Size / Volume'}
                </label>
                <input
                  type="text"
                  value={sizeEn}
                  onChange={(e) => setSizeEn(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-[#DFD5C8] bg-white px-3 text-xs focus:outline-none"
                />
              </div>
            </div>

            {!editingProduct && (
              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {lang === 'ar' ? 'صورة الاستوديو' : 'Studio Visual'}
                </label>
                <select
                  value={visualKey}
                  onChange={(e) => setVisualKey(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-[#DFD5C8] bg-white px-3 text-xs focus:outline-none"
                >
                  {VISUAL_PRESETS.map((v) => (
                    <option key={v.key} value={v.key}>
                      {lang === 'ar' ? v.labelAr : v.labelEn}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {lang === 'ar' ? 'الوصف بالعربية' : 'Arabic Description'}
                </label>
                <textarea
                  rows={2}
                  value={descAr}
                  onChange={(e) => setDescAr(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#DFD5C8] bg-white p-2.5 text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403C]">
                  {lang === 'ar' ? 'الوصف بالإنجليزية' : 'English Description'}
                </label>
                <textarea
                  rows={2}
                  value={descEn}
                  onChange={(e) => setDescEn(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#DFD5C8] bg-white p-2.5 text-xs focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="rounded-lg border border-[#DFD5C8] px-4 py-2 text-xs font-medium text-[#57534E]"
              >
                {ui.cancelBtn}
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#1C1917] px-5 py-2 text-xs font-medium text-[#FAF8F5] hover:bg-[#332E2B]"
              >
                {ui.saveBtn}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};
