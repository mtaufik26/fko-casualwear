"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import {
  Trash2,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  AlertTriangle,
  AlertCircle,
  ChevronRight,
} from "lucide-react";
import { useCart } from "@/contexts";
import { products } from "@/data/products";
import { formatCurrency } from "@/lib/utils";

export default function BagPage() {
  const t = useTranslations("bag");
  const tCommon = useTranslations("common");
  const locale = useLocale() as "id" | "en";
  const isId = locale === "id";

  const {
    items,
    updateQuantity,
    adjustQuantityToMax,
    removeItem,
    clearCart,
    subtotal,
    itemCount,
    isHydrated,
    reconciliation,
  } = useCart();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Hydration skeleton to match layout exactly and prevent SSR mismatch
  if (!mounted || !isHydrated) {
    return (
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6">
        <div className="border-b border-fko-border-grey pb-6 space-y-2 animate-pulse">
          <div className="h-3 w-32 bg-fko-border-grey/60 rounded-xs" />
          <div className="h-8 w-64 bg-fko-border-grey/70 rounded-xs" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-pulse">
          <div className="lg:col-span-8 bg-white border border-fko-border-grey rounded-xs p-6 h-64" />
          <div className="lg:col-span-4 bg-white border border-fko-border-grey rounded-xs p-6 h-64" />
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

      {/* Page Title */}
      <div className="border-b border-fko-border-grey pb-6 flex items-end justify-between">
        <div>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-fko-charcoal tracking-tight">
            {t("title")} ({itemCount})
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs text-fko-dark-grey hover:text-red-600 underline pb-1 cursor-pointer"
          >
            {t("clearBag")}
          </button>
        )}
      </div>

      {/* Global Reconciliation Alert Banner (BUSINESS-RULES.md §6) */}
      {reconciliation.hasIssues && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xs flex items-start gap-3 text-xs text-amber-900">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">{t("stockChangedTitle")}</p>
            <p className="leading-relaxed">
              {t("stockChangedDesc")}
            </p>
          </div>
        </div>
      )}

      {/* Main Bag Content */}
      {items.length === 0 ? (
        <div className="py-20 text-center bg-white border border-fko-border-grey rounded-xs p-8 space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-fko-off-white flex items-center justify-center text-fko-dark-grey">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="font-heading font-semibold text-xl text-fko-charcoal">
            {t("empty")}
          </h2>
          <p className="text-xs text-fko-dark-grey max-w-sm mx-auto leading-relaxed">
            {t("emptyDesc")}
          </p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-fko-charcoal text-white text-xs font-semibold uppercase tracking-wider rounded-xs hover:bg-black transition-colors"
            >
              <span>{t("continueShopping")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Line Items (8 cols) */}
          <div className="lg:col-span-8 bg-white border border-fko-border-grey rounded-xs divide-y divide-fko-border-grey">
            {items.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              const variant = product.variants.find((v) => v.id === item.variantId);
              const colorObj = product.colors.find((c) => c.id === variant?.colorId);
              const colorLabel = colorObj ? (colorObj.label[locale] || colorObj.label.id) : (variant?.colorId || "");
              const lineRec = reconciliation.lines.find((l) => l.variantId === item.variantId);

              return (
                <div key={item.variantId} className="p-4 sm:p-6 space-y-3">
                  <div className="flex gap-4 sm:gap-6">
                    {/* Item Thumbnail */}
                    <div className="relative w-20 sm:w-24 aspect-[4/5] bg-fko-off-white border border-fko-border-grey rounded-xs overflow-hidden shrink-0">
                      <Image
                        src={product.images[0]?.src || "/images/fallback/product-fallback.svg"}
                        alt={product.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>

                    {/* Item Meta & Controls */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link href={`/products/${product.slug}`}>
                            <h3 className="font-heading font-semibold text-sm sm:text-base text-fko-charcoal hover:underline">
                              {product.name}
                            </h3>
                          </Link>
                          <span className="font-heading font-bold text-sm sm:text-base text-fko-charcoal">
                            {formatCurrency(product.price * item.quantity)}
                          </span>
                        </div>

                        <p className="text-xs text-fko-dark-grey mt-1">
                          {t("sizeLabel")}: <strong>{variant?.size}</strong> • {t("colorLabel")}:{" "}
                          <strong>{colorLabel}</strong>
                        </p>
                        <p className="text-[11px] text-fko-dark-grey mt-0.5">
                          {t("unitPrice")}: {formatCurrency(product.price)}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        {/* Quantity Stepper */}
                        <div className="flex items-center border border-fko-border-grey rounded-xs bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                            className="px-2.5 py-1 text-xs text-fko-charcoal hover:bg-fko-off-white disabled:opacity-40"
                            disabled={item.quantity <= 1}
                            aria-label="-"
                          >
                            -
                          </button>
                          <span className="px-3 text-xs font-semibold min-w-[32px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                            className="px-2.5 py-1 text-xs text-fko-charcoal hover:bg-fko-off-white disabled:opacity-40"
                            disabled={lineRec ? item.quantity >= lineRec.maxAllowedQuantity : false}
                            aria-label="+"
                          >
                            +
                          </button>
                        </div>

                        {/* Remove item */}
                        <button
                          type="button"
                          onClick={() => removeItem(item.variantId)}
                          className="text-xs text-fko-dark-grey hover:text-red-600 flex items-center gap-1 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{t("remove")}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Stock Reconciliation Alert on Item */}
                  {lineRec?.status === "unavailable" && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xs flex items-center justify-between text-xs text-red-800">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                        <span className="font-semibold">{t("stockChangedTitle")}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        className="text-red-700 underline font-semibold hover:text-red-900"
                      >
                        {t("removeItem")}
                      </button>
                    </div>
                  )}

                  {lineRec?.status === "reduced" && (
                    <div className="p-3 bg-amber-50 border border-amber-200 rounded-xs flex items-center justify-between text-xs text-amber-900">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>{t("remainingStock", { count: lineRec.availableStock })}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => adjustQuantityToMax(item.variantId)}
                        className="text-amber-800 underline font-semibold hover:text-amber-950"
                      >
                        {t("adjustToMax", { count: lineRec.availableStock })}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Order Summary (4 cols) */}
          <div className="lg:col-span-4 bg-white border border-fko-border-grey rounded-xs p-6 space-y-5 sticky top-24">
            <h2 className="font-heading font-bold text-base text-fko-charcoal border-b border-fko-border-grey pb-3">
              {t("temporarySubtotal")}
            </h2>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between text-fko-dark-grey">
                <span>{t("subtotal")}</span>
                <span className="font-semibold text-fko-charcoal">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-fko-dark-grey">
                <span>{t("shippingEstimate")}</span>
                <span className="text-emerald-700 font-medium">{t("freeForDemo")}</span>
              </div>
              <div className="border-t border-fko-border-grey pt-3 flex items-center justify-between text-sm">
                <span className="font-bold text-fko-charcoal">{t("totalPayment")}</span>
                <span className="font-heading font-bold text-lg text-fko-charcoal">
                  {formatCurrency(subtotal)}
                </span>
              </div>
            </div>

            <div className="pt-2 space-y-3">
              {reconciliation.canCheckout ? (
                <Link
                  href="/checkout"
                  className="w-full py-3.5 bg-fko-charcoal text-white text-xs uppercase font-semibold tracking-wider rounded-xs flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-xs active:scale-[0.99]"
                >
                  <span>{t("checkout")}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  className="w-full py-3.5 bg-fko-border-grey text-fko-dark-grey text-xs uppercase font-semibold tracking-wider rounded-xs flex items-center justify-center gap-2 cursor-not-allowed"
                >
                  <span>{t("checkout")}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              {!reconciliation.canCheckout && (
                <p className="text-[11px] text-center text-red-600 font-medium">
                  {t("adjustStockWarning")}
                </p>
              )}

              <Link
                href="/shop"
                className="w-full py-2.5 text-center text-xs font-medium text-fko-dark-grey border border-fko-border-grey rounded-xs hover:bg-fko-off-white transition-colors block"
              >
                {t("continueShopping")}
              </Link>
            </div>

            <div className="pt-4 border-t border-fko-border-grey space-y-2 text-[11px] text-fko-dark-grey">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t("freeReturnsNotice")}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t("fastShipping")}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
