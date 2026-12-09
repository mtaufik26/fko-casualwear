"use client";

import React from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import { Heart, Eye } from "lucide-react";
import { Product, Inventory } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { seedInventory } from "@/data/inventory";
import { categories } from "@/data/categories";
import { STORAGE_KEYS, getStorageItem } from "@/lib/storage";
import { useWishlist } from "@/contexts";
import { QuickViewModal } from "@/components/product/quick-view-modal";

interface ProductCardProps {
  product: Product;
  priorityImage?: boolean;
  hrefQuery?: string;
}

export function ProductCard({ product, priorityImage = false, hrefQuery }: ProductCardProps) {
  const t = useTranslations("product");
  const tWishlist = useTranslations("wishlist");
  const locale = useLocale() as "id" | "en";
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [mounted, setMounted] = React.useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const inWishlist = mounted ? isInWishlist(product.id) : false;

  // Determine Primary Badge (UI-UX Spec §15: maximum 1 primary badge per card)
  let badge: { label: string; bg: string; text: string } | null = null;
  const activeInventory = mounted
    ? getStorageItem<Inventory>(STORAGE_KEYS.INVENTORY, seedInventory)
    : seedInventory;
  const isOutOfStock = product.variants.every(
    (v) => (activeInventory[v.sku]?.stock ?? 0) <= 0
  );

  if (isOutOfStock) {
    badge = { label: t("outOfStock"), bg: "bg-fko-dark-grey", text: "text-white" };
  } else if (product.isNew) {
    badge = { label: t("newArrival"), bg: "bg-fko-charcoal", text: "text-white" };
  } else if (product.isFeatured) {
    badge = { label: t("featured"), bg: "bg-white", text: "text-fko-charcoal border border-fko-border-grey" };
  }

  // Primary image
  const primaryImage = product.images[0]?.src || "/images/fallback/product-fallback.svg";
  // Hover image if available
  const hoverImage = product.images[1]?.src;

  const alt0 = product.images[0]?.alt ? (product.images[0].alt[locale] || product.name) : product.name;
  const alt1 = product.images[1]?.alt ? (product.images[1].alt[locale] || product.name) : product.name;
  const productHref = hrefQuery ? `/products/${product.slug}?${hrefQuery}` : `/products/${product.slug}`;

  const categoryLabel =
    categories.find((c) => c.id === product.categoryId)?.name[locale] ?? product.categoryId;

  return (
    <div className="group relative flex flex-col h-full bg-white border border-fko-border-grey/70 rounded-xs overflow-hidden transition-all duration-300 hover:border-fko-charcoal/40 hover:shadow-xs">
      {/* Image Container (Aspect Ratio 4:5, ASSET-PLAN.md) */}
      <Link
        href={productHref}
        className="relative block w-full aspect-[4/5] bg-fko-off-white overflow-hidden"
      >
        <Image
          src={primaryImage}
          alt={alt0}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={priorityImage}
          unoptimized={primaryImage.endsWith(".svg")}
          className={`object-cover object-center transition-transform duration-500 group-hover:scale-102 ${
            hoverImage ? "group-hover:opacity-0" : ""
          }`}
        />

        {hoverImage && (
          <Image
            src={hoverImage}
            alt={alt1}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            unoptimized={hoverImage.endsWith(".svg")}
            className="object-cover object-center opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}

        {/* Primary Badge */}
        {badge && (
          <span
            className={`absolute top-2.5 left-2.5 px-2 py-0.5 text-[10px] uppercase font-semibold tracking-wider rounded-xs shadow-xs ${badge.bg} ${badge.text}`}
          >
            {badge.label}
          </span>
        )}

        {/* Quick View Button: compact corner trigger on mobile, hover bar on desktop */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsQuickViewOpen(true);
          }}
          aria-label={t("quickView")}
          className="absolute bottom-2.5 right-2.5 sm:left-2.5 p-2 sm:py-2 bg-white/95 backdrop-blur-xs text-fko-charcoal text-[11px] font-semibold uppercase tracking-wider rounded-full sm:rounded-xs shadow-xs opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity flex items-center justify-center gap-1.5 hover:bg-white active:scale-98"
        >
          <Eye className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t("quickView")}</span>
        </button>
      </Link>

      {/* Wishlist Quick Toggle Button */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleWishlist(product.id);
        }}
        className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-xs transition-colors shadow-xs ${
          inWishlist
            ? "bg-white text-red-600 hover:bg-red-50"
            : "bg-white/80 text-fko-dark-grey hover:bg-white hover:text-fko-charcoal"
        }`}
        aria-label={inWishlist ? tWishlist("removeFromWishlist") : tWishlist("addToWishlist")}
      >
        <Heart className={`w-4 h-4 ${inWishlist ? "fill-red-600 text-red-600" : ""}`} />
      </button>

      {/* Product Details Meta */}
      <div className="flex flex-col flex-1 justify-between p-3.5 sm:p-4">
        <div>
          {/* Category & Color Count */}
          <div className="flex items-center justify-between text-[11px] text-fko-dark-grey mb-1">
            <span className="uppercase tracking-wider font-semibold">
              {categoryLabel}
            </span>
            <span>{product.colors.length} {t("color")}</span>
          </div>

          {/* Product Name */}
          <Link href={productHref}>
            <h3 className="font-heading font-semibold text-xs sm:text-sm text-fko-charcoal line-clamp-1 hover:underline">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Price */}
        <div className="pt-2 mt-auto">
          <p className="font-heading font-bold text-xs sm:text-sm text-fko-charcoal">
            {formatCurrency(product.price)}
          </p>
        </div>
      </div>

      {/* Quick View Modal */}
      {isQuickViewOpen && (
        <QuickViewModal
          product={product}
          isOpen={isQuickViewOpen}
          onClose={() => setIsQuickViewOpen(false)}
          currentLocale={locale}
          hrefQuery={hrefQuery}
        />
      )}
    </div>
  );
}
