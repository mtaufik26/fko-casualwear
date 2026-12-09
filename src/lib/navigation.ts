export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
  isMono?: boolean;
  truncate?: boolean;
}

export interface DemoInfoLabels {
  home: string;
  contact: string;
  about: string;
  story: string;
  demoInfo: string;
}

export function buildDemoInfoTrail(
  from: string | null | undefined,
  labels: DemoInfoLabels
): BreadcrumbItem[] {
  const base: BreadcrumbItem[] = [{ label: labels.home, href: "/" }];

  if (from === "contact") {
    base.push({ label: labels.contact, href: "/contact" });
  } else if (from === "about") {
    base.push({ label: labels.about, href: "/about" });
  } else if (from === "story") {
    base.push({ label: labels.about, href: "/about" });
    base.push({ label: labels.story, href: "/about/story" });
  }

  base.push({ label: labels.demoInfo });
  return base;
}

export interface LookbookLabels {
  home: string;
  about: string;
  story: string;
  collections: string;
  lookbook: string;
}

export function buildLookbookTrail(
  from: string | null | undefined,
  labels: LookbookLabels
): BreadcrumbItem[] {
  const base: BreadcrumbItem[] = [{ label: labels.home, href: "/" }];

  if (from === "about") {
    base.push({ label: labels.about, href: "/about" });
  } else if (from === "story") {
    base.push({ label: labels.about, href: "/about" });
    base.push({ label: labels.story, href: "/about/story" });
  } else if (from === "collections") {
    base.push({ label: labels.collections, href: "/collections" });
  }

  base.push({ label: labels.lookbook });
  return base;
}

export interface SystemStatusLabels {
  home: string;
  contact: string;
  demoInfo: string;
  systemStatus: string;
}

export function buildSystemStatusTrail(
  from: string | null | undefined,
  labels: SystemStatusLabels
): BreadcrumbItem[] {
  const base: BreadcrumbItem[] = [{ label: labels.home, href: "/" }];

  if (from === "contact") {
    base.push({ label: labels.contact, href: "/contact" });
  } else if (from === "demo-info") {
    base.push({ label: labels.demoInfo, href: "/demo-info" });
  }

  base.push({ label: labels.systemStatus });
  return base;
}

export interface OrdersTrailLabels {
  home: string;
  account: string;
  contact: string;
  orders: string;
}

export function buildOrdersTrail(
  from: string | null | undefined,
  labels: OrdersTrailLabels
): BreadcrumbItem[] {
  const base: BreadcrumbItem[] = [{ label: labels.home, href: "/" }];

  if (from === "contact") {
    base.push({ label: labels.contact, href: "/contact" });
  } else {
    base.push({ label: labels.account, href: "/account" });
  }

  base.push({ label: labels.orders });
  return base;
}

export function buildOrderDetailTrail(
  from: string | null | undefined,
  currentLabel: string,
  labels: OrdersTrailLabels,
  isMono = true
): BreadcrumbItem[] {
  const base: BreadcrumbItem[] = [{ label: labels.home, href: "/" }];

  if (from === "contact") {
    base.push({ label: labels.contact, href: "/contact" });
    base.push({ label: labels.orders, href: "/orders?from=contact" });
  } else {
    base.push({ label: labels.account, href: "/account" });
    base.push({ label: labels.orders, href: "/orders" });
  }

  base.push({ label: currentLabel, isMono });
  return base;
}

export interface AuthTrailLabels {
  home: string;
  account: string;
  signIn: string;
  register: string;
}

export function buildAuthTrail(
  mode: "sign-in" | "register",
  labels: AuthTrailLabels
): BreadcrumbItem[] {
  return [
    { label: labels.home, href: "/" },
    { label: labels.account, href: "/account" },
    { label: mode === "sign-in" ? labels.signIn : labels.register },
  ];
}

export interface ProductTrailParams {
  from?: string | null;
  collectionSlug?: string | null;
  collectionName?: string | null;
  searchQuery?: string | null;
  categorySlug?: string | null;
  categoryName: string;
  productName: string;
  labels: {
    home: string;
    shop: string;
    collections: string;
    lookbook: string;
    search: string;
    wishlist: string;
  };
}

export function buildProductTrail({
  from,
  collectionSlug,
  collectionName,
  searchQuery,
  categorySlug,
  categoryName,
  productName,
  labels,
}: ProductTrailParams): BreadcrumbItem[] {
  const base: BreadcrumbItem[] = [{ label: labels.home, href: "/" }];

  if (from === "collection" && collectionSlug && collectionName) {
    base.push({ label: labels.collections, href: "/collections" });
    base.push({ label: collectionName, href: `/collections/${collectionSlug}` });
  } else if (from === "lookbook") {
    base.push({ label: labels.lookbook, href: "/lookbook" });
  } else if (from === "wishlist") {
    base.push({ label: labels.wishlist, href: "/wishlist" });
  } else if (from === "search") {
    base.push({ label: labels.shop, href: "/shop" });
    base.push({
      label: labels.search,
      href: searchQuery ? `/search?q=${encodeURIComponent(searchQuery)}` : "/search",
    });
  } else {
    base.push({ label: labels.shop, href: "/shop" });
    base.push({
      label: categoryName,
      href: categorySlug ? `/shop/${categorySlug}` : "/shop",
    });
  }

  base.push({ label: productName, truncate: true });
  return base;
}

export interface CheckoutContextParams {
  isBuyNow?: boolean;
  productName?: string;
  productSlug?: string;
  categoryName?: string;
  categorySlug?: string;
  labels: {
    home: string;
    shop: string;
    bag: string;
    checkout: string;
  };
}

export function buildCheckoutTrail({
  isBuyNow,
  productName,
  productSlug,
  categoryName,
  categorySlug,
  labels,
}: CheckoutContextParams): BreadcrumbItem[] {
  const base: BreadcrumbItem[] = [{ label: labels.home, href: "/" }];

  if (isBuyNow) {
    base.push({ label: labels.shop, href: "/shop" });
    if (categoryName && categorySlug) {
      base.push({ label: categoryName, href: `/shop/${categorySlug}` });
    }
    if (productName && productSlug) {
      base.push({ label: productName, href: `/products/${productSlug}`, truncate: true });
    }
  } else {
    base.push({ label: labels.bag, href: "/bag" });
  }

  base.push({ label: labels.checkout });
  return base;
}

export interface TransactionPostCheckoutParams {
  from?: string | null;
  origin?: string | null;
  orderNumber?: string | null;
  hasOrder?: boolean;
  buyNowCheckoutHref?: string;
  productName?: string;
  productSlug?: string;
  categoryName?: string;
  categorySlug?: string;
  currentLabel: string;
  labels: {
    home: string;
    shop: string;
    bag: string;
    checkout: string;
    account: string;
    contact: string;
    orders: string;
  };
}

export function buildTransactionPostCheckoutTrail({
  from,
  origin,
  orderNumber,
  hasOrder = true,
  buyNowCheckoutHref,
  productName,
  productSlug,
  categoryName,
  categorySlug,
  currentLabel,
  labels,
}: TransactionPostCheckoutParams): BreadcrumbItem[] {
  const base: BreadcrumbItem[] = [{ label: labels.home, href: "/" }];

  if (from === "orders" || from === "order-detail") {
    if (origin === "contact") {
      base.push({ label: labels.contact, href: "/contact" });
      base.push({ label: labels.orders, href: "/orders?from=contact" });
    } else {
      base.push({ label: labels.account, href: "/account" });
      base.push({ label: labels.orders, href: "/orders" });
    }
    if (hasOrder && orderNumber) {
      base.push({
        label: orderNumber,
        href:
          origin === "contact"
            ? `/orders/${orderNumber}?from=contact`
            : `/orders/${orderNumber}`,
        isMono: true,
      });
    }
  } else if (from === "buy-now") {
    base.push({ label: labels.shop, href: "/shop" });
    if (categoryName && categorySlug) {
      base.push({ label: categoryName, href: `/shop/${categorySlug}` });
    }
    if (productName && productSlug) {
      base.push({ label: productName, href: `/products/${productSlug}`, truncate: true });
    }
    base.push({
      label: labels.checkout,
      href: buyNowCheckoutHref || "/checkout?buyNow=true",
    });
  } else {
    base.push({ label: labels.bag, href: "/bag" });
    base.push({ label: labels.checkout, href: "/checkout" });
  }

  base.push({ label: currentLabel });
  return base;
}

/**
 * Append or merge a query string onto a localized path safely.
 */
export function appendQueryParams(
  path: string,
  params: Record<string, string | null | undefined>
): string {
  const entries = Object.entries(params).filter(
    (entry): entry is [string, string] => Boolean(entry[1])
  );
  if (entries.length === 0) return path;

  const query = entries
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join("&");

  return path.includes("?") ? `${path}&${query}` : `${path}?${query}`;
}

