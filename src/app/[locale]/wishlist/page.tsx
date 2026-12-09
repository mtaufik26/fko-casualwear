"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import { Trash2, Heart, ShoppingBag, ArrowRight, ChevronRight } from "lucide-react";
import { useWishlist, useCart } from "@/contexts";
import { products } from "@/data/products";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { Product } from "@/types";
import { seedInventory } from "@/data/inventory";
import { getStorageItem, STORAGE_KEYS } from "@/lib/storage";

export default function WishlistPage() {
  const t = useTranslations("wishlist");
  const tCommon = useTranslations("common");
  const locale = useLocale() as "id" | "en";
  const isId = locale === "id";

  const { items, removeItem, clearWishlist, isHydrated } = useWishlist();
  const { addItem, openDrawer } = useCart();
  const [mounted, setMounted] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleQuickViewAdded = () => {
    if (quickViewProduct) {
      removeItem(quickViewProduct.id);
      setQuickViewProduct(null);
    }
  };

  const getStock = (vId: string): number => {
    const localInv = getStorageItem<Record<string, { stock: number }>>(
      STORAGE_KEYS.INVENTORY,
      {}
    );
    return localInv[vId]?.stock ?? seedInventory[vId]?.stock ?? 0;
  };

  const handleMoveToBag = (productId: string, variantId?: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    if (variantId) {
      const stock = getStock(variantId);
      if (stock > 0) {
        const res = addItem(productId, variantId, 1);
        if (res.success) {
          removeItem(productId);
          toast.success(t("itemMovedToast", { product: product.name }), {
            action: {
              label: t("viewBagAction"),
              onClick: () => openDrawer(),
            },
          });
          return;
        }
      }
    }

    // If variant not specified or out of stock, open Quick View for variant selection
    setQuickViewProduct(product);
  };

  if (!mounted || !isHydrated) {
    return (
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6 animate-pulse">
        <div className="border-b border-fko-border-grey pb-6 space-y-2">
          <div className="h-3 w-28 bg-fko-border-grey/60 rounded-xs" />
          <div className="h-8 w-48 bg-fko-border-grey/70 rounded-xs" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-[4/5] bg-fko-border-grey/40 rounded-xs" />
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-fko-dark-grey overflow-x-auto whitespace-nowrap">
        <Link href="/" className="hover:text-fko-charcoal transition-colors">
          {tCommon("home")}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="font-semibold text-fko-charcoal">{t("title")}</span>
      </nav>

      {/* Title */}
      <div className="border-b border-fko-border-grey pb-6 flex items-end justify-between">
        <div>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-fko-charcoal tracking-tight">
            {t("title")} ({items.length})
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearWishlist}
            className="text-xs text-fko-dark-grey hover:text-red-600 underline pb-1 cursor-pointer"
          >
            {t("removeAll")}
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="py-20 text-center bg-white border border-fko-border-grey rounded-xs p-8 space-y-4">
          <Heart className="w-12 h-12 text-fko-dark-grey mx-auto stroke-1" />
          <h2 className="font-heading font-semibold text-xl text-fko-charcoal">
            {t("emptyTitle")}
          </h2>
          <p className="text-xs text-fko-dark-grey max-w-sm mx-auto leading-relaxed">
            {t("emptyDesc")}
          </p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-fko-charcoal text-white text-xs font-semibold uppercase tracking-wider rounded-xs hover:bg-black transition-colors"
            >
              <span>{t("exploreProducts")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((item) => {
            const product = products.find((p) => p.id === item.productId);
            if (!product) return null;

            return (
              <div
                key={item.productId}
                className="group flex flex-col bg-white border border-fko-border-grey rounded-xs overflow-hidden justify-between"
              >
                <div>
                  <Link
                    href={`/products/${product.slug}?from=wishlist`}
                    className="relative block aspect-[4/5] bg-fko-off-white overflow-hidden"
                  >
                    <Image
                      src={product.images[0]?.src || "/images/fallback/product-fallback.svg"}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-102"
                    />
                  </Link>

                  <div className="p-4 space-y-1">
                    <Link href={`/products/${product.slug}?from=wishlist`}>
                      <h3 className="font-heading font-semibold text-xs sm:text-sm text-fko-charcoal line-clamp-1 hover:underline">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="font-heading font-bold text-xs sm:text-sm text-fko-charcoal">
                      {formatCurrency(product.price)}
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-0 space-y-2">
                  <button
                    type="button"
                    onClick={() => handleMoveToBag(product.id, item.variantId)}
                    className="w-full py-2 bg-fko-charcoal text-white text-xs font-semibold uppercase tracking-wider rounded-xs flex items-center justify-center gap-1.5 hover:bg-black transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{t("moveToBag")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    className="w-full py-1.5 text-xs text-fko-dark-grey hover:text-red-600 flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>{isId ? "Hapus" : "Remove"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Quick View Modal for Variant Selection when moving to bag */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          isOpen={!!quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          currentLocale={locale}
          onAddedToBag={handleQuickViewAdded}
          hrefQuery="from=wishlist"
        />
      )}
    </main>
  );
}
