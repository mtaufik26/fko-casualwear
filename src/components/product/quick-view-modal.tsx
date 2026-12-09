"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { Product } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { categories } from "@/data/categories";
import { VariantSelector } from "./variant-selector";
import { X, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCart } from "@/contexts";

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  currentLocale: string;
  onAddedToBag?: () => void;
  hrefQuery?: string;
}

export function QuickViewModal({
  product,
  isOpen,
  onClose,
  currentLocale,
  onAddedToBag,
  hrefQuery,
}: QuickViewModalProps) {
  const t = useTranslations("product");
  const isId = currentLocale === "id";
  const modalRef = useRef<HTMLDivElement>(null);
  const { isDrawerOpen } = useCart();

  // Close quick view if drawer cart is triggered
  useEffect(() => {
    if (isOpen && isDrawerOpen) {
      onClose();
    }
  }, [isOpen, isDrawerOpen, onClose]);

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const primaryImage = product.images[0]?.src || "/images/fallback/product-fallback.svg";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-white border border-fko-border-grey rounded-xs shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-fko-charcoal shadow-xs transition-colors"
          aria-label="Tutup pratinjau cepat"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-5 sm:p-6">
          {/* Left: Product Image */}
          <div className="relative aspect-[4/5] bg-fko-off-white border border-fko-border-grey rounded-xs overflow-hidden">
            <Image
              src={primaryImage}
              alt={isId ? product.images[0]?.alt.id || product.name : product.images[0]?.alt.en || product.name}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover object-center"
            />
          </div>

          {/* Right: Info & Variant Selector */}
          <div className="flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-fko-dark-grey">
                {categories.find((c) => c.id === product.categoryId)?.name[isId ? "id" : "en"] ??
                  product.categoryId}
              </span>
              <h2
                id="quick-view-title"
                className="font-heading font-bold text-xl sm:text-2xl text-fko-charcoal mt-1 tracking-tight"
              >
                {product.name}
              </h2>
              <p className="font-heading font-semibold text-lg text-fko-charcoal mt-1">
                {formatCurrency(product.price)}
              </p>

              <p className="text-xs text-fko-dark-grey leading-relaxed mt-3">
                {isId ? product.shortDescription.id : product.shortDescription.en}
              </p>
            </div>

            {/* Variant Selector */}
            <div className="pt-2 border-t border-fko-border-grey/70">
              <VariantSelector
                product={product}
                currentLocale={currentLocale}
                onAddedToBag={() => {
                  onAddedToBag?.();
                  onClose();
                }}
              />
            </div>

            {/* View Full Details Link */}
            <div className="pt-3 border-t border-fko-border-grey/70 text-center">
              <Link
                href={hrefQuery ? `/products/${product.slug}?${hrefQuery}` : `/products/${product.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-fko-charcoal hover:underline"
              >
                <span>{t("viewFullDetails")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

