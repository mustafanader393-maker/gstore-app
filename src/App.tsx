import React, { useEffect, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CheckoutView } from './components/CheckoutView';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderTrackingView } from './components/OrderTrackingView';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SkinConcernCarousel } from './components/SkinConcernCarousel';
import { SkinQuizView } from './components/SkinQuizView';
import { TrustSection } from './components/TrustSection';
import { INITIAL_ORDERS, INITIAL_PRODUCTS } from './data/seedData';
import {
  CATEGORY_LABELS,
  FREE_SHIPPING_THRESHOLD_EGP,
  getUi,
  PROMO_CODES,
  STANDARD_SHIPPING_EGP,
} from './i18n/translations';
import {
  AppView,
  CartItem,
  CatalogFilters,
  Language,
  Order,
  OrderCustomer,
  OrderStatus,
  PaymentMethod,
  Product,
  ProductCategory,
  ProductReview,
  SkinConcern,
} from './types';
import { tText } from './utils/format';

const STORAGE_KEYS = {
  lang: 'gstore_lang_v1',
  products: 'gstore_products_v1',
  orders: 'gstore_orders_v1',
  cart: 'gstore_cart_v1',
  wishlist: 'gstore_wishlist_v1',
};

const ADMIN_SESSION_KEY = 'gstore_admin_auth_v1';
const ADMIN_PASSWORD = 'GSTORE2026';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => readStorage<Language>(STORAGE_KEYS.lang, 'ar'));
  const [products, setProducts] = useState<Product[]>(() => readStorage<Product[]>(STORAGE_KEYS.products, INITIAL_PRODUCTS));
  const [orders, setOrders] = useState<Order[]>(() => readStorage<Order[]>(STORAGE_KEYS.orders, INITIAL_ORDERS));
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [
      { productId: 'gst-hyaluronic-serum', variantId: 'v-30ml', quantity: 1 },
    ])
  );
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage<string[]>(STORAGE_KEYS.wishlist, ['gst-satin-tint']));

  const [activeView, setActiveView] = useState<AppView>('store');
  const [adminTaps, setAdminTaps] = useState(0);
  const [isAdminAuthed, setIsAdminAuthed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [cartOpen, setCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [trackingLookupId, setTrackingLookupId] = useState('');

  const maxCatalogPrice = Math.max(4000, ...products.map((p) => p.priceEgp));

  const [filters, setFilters] = useState<CatalogFilters>({
    category: 'all',
    skinType: 'all',
    concern: 'all',
    maxPriceEgp: maxCatalogPrice,
    sortBy: 'featured',
    wishlistOnly: false,
    searchQuery: '',
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {}
  }, [lang]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products)); } catch {}
  }, [products]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders)); } catch {}
  }, [orders]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart)); } catch {}
  }, [cart]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist)); } catch {}
  }, [wishlist]);

  const ui = getUi(lang);
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToCatalog = () => {
    setTimeout(() => {
      const el = document.getElementById('gstore-catalog');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleSelectCategory = (cat: ProductCategory | 'bestsellers' | 'all') => {
    setFilters((prev) => ({ ...prev, category: cat, wishlistOnly: false }));
    if (cat !== 'all') scrollToCatalog();
  };

  const handleSelectConcern = (concern: SkinConcern) => {
    setFilters((prev) => ({
      ...prev,
      concern: prev.concern === concern ? 'all' : concern,
      wishlistOnly: false,
    }));
    scrollToCatalog();
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleAddToCart = (product: Product, variantId?: string, qty = 1) => {
    const chosenVariantId = variantId || product.variants[0]?.id || 'default';
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === product.id && item.variantId === chosenVariantId
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id && item.variantId === chosenVariantId
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { productId: product.id, variantId: chosenVariantId, quantity: qty }];
    });
  };

  const handleBuyNow = (product: Product, variantId: string, qty: number) => {
    handleAddToCart(product, variantId, qty);
    setSelectedProduct(null);
    setCartOpen(false);
    setActiveView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateCartQty = (productId: string, variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const handleAddReview = (productId: string, review: Omit<ProductReview, 'id' | 'date'>) => {
    const newReview: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const updatedReviews = [newReview, ...p.reviews];
        const newCount = p.reviewCount + 1;
        const newAvg = (p.rating * p.reviewCount + newReview.rating) / newCount;
        const updated = {
          ...p,
          reviews: updatedReviews,
          reviewCount: newCount,
          rating: Math.round(newAvg * 10) / 10,
        };
        if (selectedProduct?.id === productId) setSelectedProduct(updated);
        return updated;
      })
    );
  };

  const handlePlaceOrder = (customer: OrderCustomer, paymentMethod: PaymentMethod): Order => {
    const resolvedItems = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        const variant = product.variants.find((v) => v.id === item.variantId) || product.variants[0];
        return {
          productId: product.id,
          variantId: variant?.id || item.variantId,
          name: product.name,
          variantLabel: variant ? variant.label : product.sizeLabel,
          priceEgp: variant ? variant.priceEgp : product.priceEgp,
          quantity: item.quantity,
          visual: product.primaryVisual,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const subtotal = resolvedItems.reduce((sum, item) => sum + item.priceEgp * item.quantity, 0);
    const activePromo = promoCode ? PROMO_CODES[promoCode.toUpperCase()] : undefined;
    const discount = activePromo ? Math.round((subtotal * activePromo.discountPercent) / 100) : 0;
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD_EGP || activePromo?.freeShipping ? 0 : STANDARD_SHIPPING_EGP;
    const total = Math.max(0, subtotal - discount) + shipping;

    const maxNum = orders.reduce((max, o) => {
      const n = parseInt(o.id.replace(/\D/g, ''), 10);
      return Number.isNaN(n) ? max : Math.max(max, n);
    }, 1049);

    const newOrder: Order = {
      id: `GST-${maxNum + 1}`,
      createdAt: new Date().toISOString(),
      status: 'confirmed',
      paymentMethod,
      customer,
      items: resolvedItems,
      subtotalEgp: subtotal,
      discountEgp: discount,
      shippingEgp: shipping,
      totalEgp: total,
      promoCode: promoCode || undefined,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setProducts((prev) =>
      prev.map((p) => {
        const orderedQty = resolvedItems
          .filter((ri) => ri.productId === p.id)
          .reduce((s, ri) => s + ri.quantity, 0);
        return orderedQty === 0 ? p : { ...p, stock: Math.max(0, p.stock - orderedQty) };
      })
    );
    setCart([]);
    setPromoCode('');
    return newOrder;
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  const handleSecretAdminTap = () => {
    setAdminTaps((prev) => {
      const next = prev + 1;
      if (next >= 5) {
        setActiveView('admin' as AppView);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return 0;
      }
      return next;
    });
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAdminAuthed(true);
      setLoginError('');
      setPasswordInput('');
      try { sessionStorage.setItem(ADMIN_SESSION_KEY, 'true'); } catch {}
    } else {
      setLoginError(lang === 'ar' ? 'كلمة المرور غير صحيحة' : 'Invalid password');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminAuthed(false);
    try { sessionStorage.removeItem(ADMIN_SESSION_KEY); } catch {}
    setActiveView('store');
  };

  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const isAdminView = (activeView as string) === 'admin';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917]">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        activeView={activeView}
        onNavigateView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectCategory={handleSelectCategory}
        products={products}
        onOpenProduct={(p) => setSelectedProduct(p)}
        cartCount={totalCartItems}
        onOpenCart={() => setCartOpen(true)}
        wishlistCount={wishlist.length}
        wishlistOnly={filters.wishlistOnly}
        onToggleWishlistFilter={() => {
          setFilters((prev) => ({ ...prev, wishlistOnly: !prev.wishlistOnly }));
          scrollToCatalog();
        }}
        searchQuery={filters.searchQuery}
        onSearchChange={(q) => setFilters((prev) => ({ ...prev, searchQuery: q }))}
      />

      <main className="flex-1">
        {activeView === 'store' && (
          <>
            <HeroSection
              lang={lang}
              onShopNow={scrollToCatalog}
              onExploreBestSellers={() => {
                setActiveView('quiz');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            <SkinConcernCarousel
              lang={lang}
              selectedConcern={filters.concern}
              onSelectConcern={handleSelectConcern}
            />

            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
              <div className="flex items-end justify-between border-b border-[#E5DDD3] pb-4">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#1C1917] sm:text-3xl">
                    {ui.bestSellersHeading}
                  </h2>
                  <p className="mt-1 text-sm text-[#57534E]">{ui.bestSellersSub}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectCategory('bestsellers')}
                  className="text-xs font-medium text-[#8C6743] hover:text-[#1C1917] whitespace-nowrap"
                >
                  {tText(CATEGORY_LABELS.all, lang)}
                </button>
              </div>
              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {bestSellers.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    lang={lang}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onQuickAdd={(p) => handleAddToCart(p)}
                    onOpenDetails={(p) => setSelectedProduct(p)}
                  />
                ))}
              </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
              <div className="flex items-end justify-between border-b border-[#E5DDD3] pb-4">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#1C1917] sm:text-3xl">
                    {ui.newArrivalsHeading}
                  </h2>
                  <p className="mt-1 text-sm text-[#57534E]">{ui.newArrivalsSub}</p>
                </div>
              </div>
              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {newArrivals.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    lang={lang}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onQuickAdd={(p) => handleAddToCart(p)}
                    onOpenDetails={(p) => setSelectedProduct(p)}
                  />
                ))}
              </div>
            </section>

            <CatalogSection
              lang={lang}
              products={products}
              filters={filters}
              onUpdateFilters={(patch) => setFilters((prev) => ({ ...prev, ...patch }))}
              onResetFilters={() =>
                setFilters({
                  category: 'all',
                  skinType: 'all',
                  concern: 'all',
                  maxPriceEgp: maxCatalogPrice,
                  sortBy: 'featured',
                  wishlistOnly: false,
                  searchQuery: '',
                })
              }
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
              onQuickAdd={(p) => handleAddToCart(p)}
              onOpenProduct={(p) => setSelectedProduct(p)}
            />

            <TrustSection lang={lang} />
          </>
        )}

        {activeView === 'quiz' && (
          <SkinQuizView
            lang={lang}
            products={products}
            onOpenProduct={(p) => setSelectedProduct(p)}
            onAddToCart={handleAddToCart}
            onOpenCart={() => setCartOpen(true)}
            onBackToStore={() => {
              setActiveView('store');
              scrollToCatalog();
            }}
          />
        )}

        {activeView === 'checkout' && (
          <CheckoutView
            lang={lang}
            items={cart}
            products={products}
            promoCode={promoCode}
            onPlaceOrder={handlePlaceOrder}
            onBackToStore={() => setActiveView('store')}
            onTrackOrder={(orderId) => {
              setTrackingLookupId(orderId);
              setActiveView('tracking');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'tracking' && (
          <OrderTrackingView
            lang={lang}
            orders={orders}
            initialLookupId={trackingLookupId}
          />
        )}

        {isAdminView && !isAdminAuthed && (
          <section className="mx-auto max-w-md px-4 py-16 sm:px-6">
            <div className="rounded-2xl border border-[#E5DDD3] bg-white p-6 shadow-sm">
              <h1 className="font-editorial text-2xl font-semibold text-[#1C1917]">
                {lang === 'ar' ? 'دخول لوحة الإدارة' : 'Admin Login'}
              </h1>
              <form onSubmit={handleAdminLogin} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#44403C]">
                    {lang === 'ar' ? 'كلمة المرور' : 'Password'}
                  </label>
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="mt-1.5 w-full rounded-xl border border-[#D6CEC2] px-3.5 py-2.5 text-sm outline-none focus:border-[#8C6743]"
                    required
                  />
                </div>
                {loginError && <p className="text-xs font-medium text-red-600">{loginError}</p>}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveView('store')}
                    className="rounded-xl border border-[#E5DDD3] px-4 py-2 text-xs font-medium text-[#44403C]"
                  >
                    {lang === 'ar' ? 'العودة للمتجر' : 'Back to Store'}
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#1C1917] px-5 py-2 text-xs font-medium text-white"
                  >
                    {lang === 'ar' ? 'دخول' : 'Sign In'}
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}

        {isAdminView && isAdminAuthed && (
          <div>
            <div className="mx-auto flex max-w-7xl justify-end px-4 pt-6 sm:px-6">
              <button
                type="button"
                onClick={handleAdminLogout}
                className="rounded-lg border border-[#E5DDD3] bg-white px-3 py-1.5 text-xs font-medium text-[#44403C]"
              >
                {lang === 'ar' ? 'تسجيل خروج من الإدارة' : 'Logout Admin'}
              </button>
            </div>
            <AdminDashboard
              lang={lang}
              orders={orders}
              products={products}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onAddProduct={(newProduct) => setProducts((prev) => [newProduct, ...prev])}
              onUpdateProduct={(updated) =>
                setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
              }
              onDeleteProduct={(id) => setProducts((prev) => prev.filter((p) => p.id !== id))}
            />
          </div>
        )}
      </main>

      <footer className="border-t border-[#E5DDD3] bg-[#F2ECE4]/60">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <button
                type="button"
                onClick={handleSecretAdminTap}
                className="font-editorial text-2xl font-semibold text-[#1C1917] cursor-default focus:outline-none"
              >
                Gstore
              </button>
              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#57534E]">
                {ui.footerTagline}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#44403C]">
              <button
                type="button"
                onClick={() => {
                  setActiveView('store');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[#1C1917]"
              >
                {ui.navStore}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveView('quiz');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[#1C1917]"
              >
                {ui.navQuiz}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveView('tracking');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[#1C1917]"
              >
                {ui.navTrack}
              </button>
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
                className="hover:text-[#1C1917]"
              >
                {lang === 'ar' ? 'English' : 'العربية'}
              </button>
            </div>
          </div>
          <div className="mt-8 border-t border-[#DFD5C8] pt-5 text-[11px] text-[#57534E]">
            {ui.footerRights}
          </div>
        </div>
      </footer>

      <ProductDetailModal
        product={selectedProduct}
        lang={lang}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onAddReview={handleAddReview}
      />

      <CartDrawer
        open={cartOpen}
        lang={lang}
        items={cart}
        products={products}
        promoCode={promoCode}
        onPromoCodeChange={setPromoCode}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          setCartOpen(false);
          setActiveView('checkout');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
