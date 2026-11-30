export type Language = 'ar' | 'en';

export interface LocalizedText {
  ar: string;
  en: string;
}

export type ProductCategory = 'skincare' | 'makeup' | 'serums' | 'sets';

export type SkinType = 'oily' | 'dry' | 'combination' | 'sensitive' | 'all';

export type SkinConcern =
  | 'hydration'
  | 'anti-aging'
  | 'acne'
  | 'brightening'
  | 'sensitive';

export interface ProductVariant {
  id: string;
  label: LocalizedText;
  priceEgp: number;
  swatchHex?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: LocalizedText;
  verifiedSkinType: SkinType;
}

export type GalleryFrame =
  | { type: 'image'; src: string; zoom?: boolean; alt: LocalizedText }
  | { type: 'studio'; variant: 'clarifying-drops' | 'milk-cleanser' | 'mineral-veil'; shadeHex?: string; alt: LocalizedText }
  | { type: 'botanical'; title: LocalizedText; actives: string[]; note: LocalizedText };

export interface Product {
  id: string;
  sku: string;
  name: LocalizedText;
  tagline: LocalizedText;
  category: ProductCategory;
  skinTypes: SkinType[];
  concerns: SkinConcern[];
  priceEgp: number;
  compareAtEgp?: number;
  sizeLabel: LocalizedText;
  stock: number;
  rating: number;
  reviewCount: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  primaryVisual: GalleryFrame;
  gallery: GalleryFrame[];
  variants: ProductVariant[];
  description: LocalizedText;
  keyIngredients: LocalizedText;
  howToUse: LocalizedText;
  reviews: ProductReview[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export type OrderStatus =
  | 'confirmed'
  | 'preparing'
  | 'out_for_delivery'
  | 'delivered';

export type PaymentMethod = 'cod' | 'card';

export interface OrderItemSnapshot {
  productId: string;
  variantId: string;
  name: LocalizedText;
  variantLabel: LocalizedText;
  priceEgp: number;
  quantity: number;
  visual: GalleryFrame;
}

export interface OrderCustomer {
  fullName: string;
  countryCode: string;
  phone: string;
  altPhone?: string;
  governorate: string;
  streetAddress: string;
  notes?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  customer: OrderCustomer;
  items: OrderItemSnapshot[];
  subtotalEgp: number;
  discountEgp: number;
  shippingEgp: number;
  totalEgp: number;
  promoCode?: string;
}

export type AppView = 'store' | 'quiz' | 'checkout' | 'tracking' | 'admin';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'top-rated';

export interface CatalogFilters {
  category: ProductCategory | 'all' | 'bestsellers';
  skinType: SkinType | 'all';
  concern: SkinConcern | 'all';
  maxPriceEgp: number;
  sortBy: SortOption;
  wishlistOnly: boolean;
  searchQuery: string;
}

export interface SkinQuizAnswers {
  skinType: Exclude<SkinType, 'all'>;
  concerns: SkinConcern[];
  sensitivity: 'calm' | 'occasional' | 'reactive';
  climate: 'sunny_outdoor' | 'ac_indoor' | 'humid_urban';
  routineGoal: 'minimalist' | 'complete';
}

export interface RoutineStep {
  stepNumber: number;
  stepLabel: string;
  productId: string;
  whyItFits: string;
  usageTip: string;
}

export interface SkinAnalysisResult {
  skinProfileTitle: string;
  skinSummary: string;
  keyFocus: string;
  climateTip: string;
  visualObservation?: string;
  morningRoutine: RoutineStep[];
  eveningRoutine: RoutineStep[];
}

