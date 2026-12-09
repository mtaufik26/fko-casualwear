// FKO Domain Types — Defined strictly according to DATA-SPECIFICATION.md & BUSINESS-RULES.md

export interface LText {
  id: string;
  en: string;
}

export type CategoryId =
  | "t-shirts"
  | "shirts"
  | "hoodies-sweatshirts"
  | "pants"
  | "outerwear"
  | "accessories";

export interface Category {
  id: CategoryId;
  slug: string;
  name: LText;
  description: LText;
  image: string;
}

export type CollectionId = "collection-01" | "collection-02" | "collection-03";

export interface Collection {
  id: CollectionId;
  slug: string;
  edition: string; // "01", "02", "03"
  name: string; // "Collection 01", "Collection 02", "Collection 03"
  theme: LText; // Working default theme description
  description: LText;
  coverImage: string;
  lookbookImages: string[];
}

export interface ProductColor {
  id: string; // e.g. "black", "off-white", "heather-grey", "charcoal", "olive", "navy"
  label: LText;
  hex: string;
}

export interface ProductVariant {
  id: string; // format: "{productSku}-{colorId}-{size}"
  productId: string;
  sku: string;
  size: string; // "XS", "S", "M", "L", "XL", "XXL", "ONE", or waist "28"-"36"
  colorId: string;
}

export interface StockRecord {
  variantId: string;
  stock: number; // integer >= 0
}

export type Inventory = Record<string, StockRecord>;

export interface ProductImage {
  src: string;
  colorId: string | null;
  alt: LText;
  kind: "studio" | "detail" | "editorial";
  isPlaceholder: boolean;
}

export interface Review {
  id: string;
  productId: string;
  rating: 1 | 2 | 3 | 4 | 5;
  authorName: string;
  body: LText | string;
  createdAt: string; // ISO date string
  isDemo: true;
  source: "seed" | "user";
}

export interface ShippingService {
  id: string;
  name: string; // e.g. "FKO Demo Express", "FKO Demo Regular", "FKO Demo Economy"
  fee: number;
  estimate: LText;
}

export interface Address {
  id: string;
  label?: string; // e.g. "Rumah", "Kantor", "Home", "Office"
  recipientName: string;
  phone: string;
  street: string;
  district?: string; // Kecamatan / Suburb / District (optional for international)
  city: string; // Kota / City
  province: string; // Provinsi / State / Region
  postalCode: string; // Postal code / ZIP code
  country: string; // ISO 2-letter or country name: e.g. "ID", "US", "SG", "GB", etc.
  notes?: string;
}

export interface Customer {
  id: string;
  displayName: string;
  email: string;
  addressIds: string[];
  defaultAddressId: string | null;
  language: "id" | "en";
}

export interface Product {
  id: string; // slot ID: "TS-01" to "AC-04"
  sku: string; // e.g. "FKO-TS-01"
  slug: string; // e.g. "fko-relaxed-t-shirt-ts-01"
  name: string; // Single brand name: "FKO Relaxed T-Shirt (TS-01)"
  categoryId: CategoryId;
  collectionId: CollectionId;
  price: number; // integer in IDR
  shortDescription: LText;
  description: LText;
  images: ProductImage[];
  colors: ProductColor[];
  variants: ProductVariant[];
  materials: LText;
  fit: LText;
  careInstructions: LText;
  highlights: LText[];
  sizeGuideId: "tops" | "pants" | "accessories";
  modelMeasurements?: LText;
  isFeatured: boolean; // maximum 6 products across catalog
  isNew: boolean; // derived: products in Collection 03 (latest edition)
  createdAt: string;
  relatedProductIds: string[]; // 4 curated product IDs
}

// Order & Transaction Types (BUSINESS-RULES.md)
export type OrderStatus =
  | "pending_payment"
  | "paid"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentStatus =
  | "pending"
  | "paid"
  | "failed"
  | "refunded"
  | "cancelled";

export type PaymentMethod =
  | "credit_card"
  | "paypal"
  | "bank_transfer"
  | "e_wallet"
  | "qr"
  | "cod";

export interface OrderItemSnapshot {
  productId: string;
  productName: string;
  variantId: string;
  sku: string;
  size: string;
  colorLabel: LText;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  imageSrc: string;
}

export interface TrackingEvent {
  at: string;
  statusKey: string;
  message: LText;
}

export interface OrderTracking {
  number: string; // Format: "FKO-TRK-XXXXXXXXXX"
  events: TrackingEvent[];
}

export interface OrderCancellation {
  at: string;
  reason?: string;
  fromStatus: OrderStatus;
}

export interface PaymentAttempt {
  id: string;
  at: string;
  result: "success" | "failed";
  method: PaymentMethod;
}

export interface StatusHistoryEntry {
  status: OrderStatus;
  at: string;
  note?: string;
}

export interface Order {
  id: string;
  orderNumber: string; // Format: "FKO-YYMMDD-XXXXX"
  createdAt: string;
  ownerType: "guest" | "account";
  customerId: string | null;
  contactEmail: string;
  items: OrderItemSnapshot[];
  shippingAddress: Address;
  shippingService: ShippingService;
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  stockDeducted: boolean;
  stockRestored: boolean;
  paymentAttempts: PaymentAttempt[];
  statusHistory: StatusHistoryEntry[];
  tracking: OrderTracking | null;
  cancellation: OrderCancellation | null;
  isSeed?: boolean;
}

// Cart & Wishlist Item Types
export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number; // 1 to min(5, available stock)
  addedAt: string;
}

export interface WishlistItem {
  productId: string;
  variantId?: string;
  addedAt: string;
}

