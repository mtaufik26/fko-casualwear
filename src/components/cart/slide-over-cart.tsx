"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import {
  X,
  Trash2,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  AlertTriangle,
  AlertCircle,
} from "lucide-react";
import { useCart } from "@/contexts";
import { products } from "@/data/products";
import { formatCurrency } from "@/lib/utils";

interface SlideOverCartProps {
  isOpen?: boolean;
  onClose?: () => void;
}

/**
 * SlideOverCart - Slide-over Drawer Cart
 * Part of FKO BRAN's integrated dual-mode shopping bag architecture.
 * Implements BUSINESS-RULES.md §6 reconciliation rules and live stock tracking.
 */
export function SlideOverCart({ isOpen: propIsOpen, onClose: propOnClose }: SlideOverCartProps) {
  const t = useTranslations("bag");
  const locale = useLocale() as "id" | "en";
  const {
    items,
    updateQuantity,
    adjustQuantityToMax,
    removeItem,
    subtotal,
    itemCount,
    isDrawerOpen,
    closeDrawer,
    reconciliation,
  } = useCart();

  const drawerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  // Controlled or context-driven state
  const isOpen = propIsOpen !== undefined ? propIsOpen : isDrawerOpen;
  const handleClose = propOnClose !== undefined ? propOnClose : closeDrawer;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close on ESC and lock body scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleClose]);

  if (!isOpen || !mounted) return null;

  const content = (
    <div
      className="fixed inset-0 z-[100] overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={t("title")}
    >
      {/* 1. Backdrop (Solid dark overlay covering whole viewport) */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* 2. Slide-over panel container (Full viewport height pinned to right) */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10 h-full h-[100dvh]">
        <div
          ref={drawerRef}
          onClick={(e) => e.stopPropagation()}
          className="w-screen max-w-md bg-white h-full h-[100dvh] flex flex-col shadow-2xl border-l border-fko-border-grey animate-in slide-in-from-right duration-300 relative z-10"
        >
          {/* Header (Pinned, Non-shrinking, 100% Solid White) */}
          <div className="shrink-0 p-5 sm:p-6 border-b border-fko-border-grey flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-fko-charcoal" />
              <h2 className="font-heading font-bold text-base text-fko-charcoal">
                {t("title")} ({itemCount})
              </h2>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="p-1.5 rounded-sm text-fko-dark-grey hover:text-fko-charcoal hover:bg-fko-off-white transition-colors"
              aria-label={t("closeDrawer")}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Micro Reassurance Banner (Pinned) */}
          <div className="shrink-0 bg-fko-off-white text-fko-dark-grey px-5 py-2 text-[11px] flex items-center justify-between border-b border-fko-border-grey">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {t("freeReturnsNotice")}
            </span>
            <span className="text-fko-dark-grey">{t("fastShipping")}</span>
          </div>

          {/* Reconciliation Warning Banner (BUSINESS-RULES.md §6) */}
          {reconciliation.hasIssues && (
            <div className="shrink-0 bg-amber-50 border-b border-amber-200 p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="font-semibold">{t("stockChangedTitle")}</p>
                <p className="text-[11px] text-amber-800 leading-tight">
                  {t("stockChangedDesc")}
                </p>
              </div>
            </div>
          )}

          {/* Cart Item List (Scrollable Area, min-h-0 allows proper flex overflow) */}
          <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 space-y-4 divide-y divide-fko-border-grey bg-white">
            {items.length === 0 ? (
              <div className="py-20 text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-fko-off-white flex items-center justify-center text-fko-dark-grey">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold text-fko-charcoal">
                  {t("empty")}
                </p>
                <p className="text-xs text-fko-dark-grey max-w-xs mx-auto">
                  {t("emptyDesc")}
                </p>
                <div className="pt-2">
                  <Link
                    href="/shop"
                    onClick={handleClose}
                    className="inline-block px-5 py-2 bg-fko-charcoal text-white text-xs uppercase font-semibold tracking-wider rounded-xs hover:bg-fko-dark-grey transition-colors"
                  >
                    {t("continueShopping")}
                  </Link>
                </div>
              </div>
            ) : (
              items.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                const variant = product.variants.find((v) => v.id === item.variantId);
                const colorObj = product.colors.find((c) => c.id === variant?.colorId);
                const colorLabel = colorObj ? (colorObj.label[locale] || colorObj.label.id) : (variant?.colorId || "");
                const lineRec = reconciliation.lines.find((l) => l.variantId === item.variantId);

                return (
                  <div key={item.variantId} className="pt-4 first:pt-0 space-y-2">
                    <div className="flex gap-4">
                      <div className="relative w-16 h-20 bg-fko-off-white border border-fko-border-grey rounded-xs overflow-hidden shrink-0">
                        <Image
                          src={product.images[0]?.src || "/images/fallback/product-fallback.svg"}
                          alt={product.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-xs font-semibold text-fko-charcoal line-clamp-1">
                            {product.name}
                          </h4>
                          <p className="text-[11px] text-fko-dark-grey mt-0.5">
                            {t("sizeLabel")}: <strong>{variant?.size}</strong> • {t("colorLabel")}:{" "}
                            <strong>{colorLabel}</strong>
                          </p>
                          <p className="text-xs font-semibold text-fko-charcoal mt-1">
                            {formatCurrency(product.price)}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-2.5">
                          {/* Quantity Stepper */}
                          <div className="flex items-center border border-fko-border-grey rounded-xs bg-white">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                              className="px-2 py-0.5 text-xs text-fko-charcoal hover:bg-fko-off-white disabled:opacity-40"
                              disabled={item.quantity <= 1}
                              aria-label="-"
                            >
                              -
                            </button>
                            <span className="px-3 text-xs font-semibold min-w-[28px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                              className="px-2 py-0.5 text-xs text-fko-charcoal hover:bg-fko-off-white disabled:opacity-40"
                              disabled={lineRec ? item.quantity >= lineRec.maxAllowedQuantity : false}
                              aria-label="+"
                            >
                              +
                            </button>
                          </div>

                          {/* Remove item button */}
                          <button
                            type="button"
                            onClick={() => removeItem(item.variantId)}
                            className="text-fko-dark-grey hover:text-red-600 p-1.5 rounded-sm transition-colors"
                            aria-label={t("removeItem")}
                            title={t("removeItem")}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Stock Reconciliation Alert on Item (BUSINESS-RULES.md §6) */}
                    {lineRec?.status === "unavailable" && (
                      <div className="p-2 bg-red-50 border border-red-200 rounded-xs flex items-center justify-between text-[11px] text-red-800">
                        <div className="flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0" />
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
                      <div className="p-2 bg-amber-50 border border-amber-200 rounded-xs flex items-center justify-between text-[11px] text-amber-900">
                        <div className="flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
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
              })
            )}
          </div>

          {/* Footer Checkout Summary (Pinned at bottom, 100% Solid White Background) */}
          {items.length > 0 && (
            <div className="shrink-0 p-5 sm:p-6 border-t border-fko-border-grey bg-white space-y-3.5 shadow-md">
              <div className="flex items-center justify-between text-sm">
                <span className="text-fko-dark-grey font-medium">{t("subtotal")}</span>
                <span className="font-heading font-bold text-lg text-fko-charcoal">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <p className="text-[11px] text-fko-dark-grey leading-tight">
                {t("shippingNote")}
              </p>
              <div className="space-y-2 pt-1">
                {reconciliation.canCheckout ? (
                  <Link
                    href="/checkout"
                    onClick={handleClose}
                    className="w-full py-3 bg-fko-charcoal text-white text-xs font-semibold uppercase tracking-wider rounded-xs flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-xs active:scale-[0.99]"
                  >
                    <span>{t("checkout")}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="w-full py-3 bg-fko-border-grey text-fko-dark-grey text-xs font-semibold uppercase tracking-wider rounded-xs flex items-center justify-center gap-2 cursor-not-allowed"
                    title={t("resolveStockNotice")}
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
                  href="/bag"
                  onClick={handleClose}
                  className="w-full py-2.5 text-center text-xs font-medium text-fko-dark-grey border border-fko-border-grey rounded-xs hover:bg-fko-off-white transition-colors block"
                >
                  {t("viewFullBag")}
                </Link>
              </div>
              <div className="pt-1 flex items-center justify-center gap-1.5 text-[10px] text-fko-dark-grey">
                <ShieldCheck className="w-3.5 h-3.5 text-fko-charcoal" />
                <span>{t("demoDisclaimer")}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}