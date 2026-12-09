"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "@/i18n/routing";
import { Product, ProductColor, ProductVariant } from "@/types";
import { useCart, useWishlist } from "@/contexts";
import { seedInventory } from "@/data/inventory";
import { getStorageItem, STORAGE_KEYS } from "@/lib/storage";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { Heart, ShoppingBag, Check, AlertCircle, Ruler, Droplets, Zap } from "lucide-react";

interface VariantSelectorProps {
  product: Product;
  currentLocale: string;
  onColorChange?: (colorId: string) => void;
  onOpenSizeGuide?: () => void;
  onOpenCareGuide?: () => void;
  onAddedToBag?: () => void;
}

export function VariantSelector({
  product,
  currentLocale,
  onColorChange,
  onOpenSizeGuide,
  onOpenCareGuide,
  onAddedToBag,
}: VariantSelectorProps) {
  const t = useTranslations("product");
  const tWishlist = useTranslations("wishlist");
  const isId = currentLocale === "id";
  const router = useRouter();

  const { addItem, isHydrated: isCartHydrated, openDrawer } = useCart();
  const { isInWishlist, toggleWishlist, isHydrated: isWishlistHydrated } = useWishlist();

  const [mounted, setMounted] = useState(false);
  const [isJustAdded, setIsJustAdded] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // 1. Initial color & size selections
  const defaultColor = product.colors[0];
  const [selectedColor, setSelectedColor] = useState<ProductColor>(defaultColor);

  // Available sizes for this product
  const availableSizes = useMemo(() => {
    const sizeSet = new Set<string>();
    product.variants.forEach((v) => sizeSet.add(v.size));
    return Array.from(sizeSet);
  }, [product.variants]);

  const [selectedSize, setSelectedSize] = useState<string>(availableSizes[0] || "M");
  const [quantity, setQuantity] = useState(1);

  // Notify parent of color change (e.g. to filter gallery)
  const handleColorSelect = (color: ProductColor) => {
    setSelectedColor(color);
    onColorChange?.(color.id);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("fko:pdp-color", { detail: color.id }));
    }
  };

  // Find corresponding variant
  const currentVariant: ProductVariant | undefined = useMemo(() => {
    return product.variants.find(
      (v) => v.colorId === selectedColor.id && v.size === selectedSize
    );
  }, [product.variants, selectedColor.id, selectedSize]);

  // Read live stock from storage / seed
  const currentStock = useMemo(() => {
    if (!mounted || !currentVariant) {
      return currentVariant ? seedInventory[currentVariant.id]?.stock ?? 0 : 0;
    }
    const localInv = getStorageItem<Record<string, { stock: number }>>(
      STORAGE_KEYS.INVENTORY,
      {}
    );
    if (localInv[currentVariant.id] !== undefined) {
      return localInv[currentVariant.id].stock;
    }
    return seedInventory[currentVariant.id]?.stock ?? 0;
  }, [mounted, currentVariant]);

  // Adjust quantity if current stock is lower than requested
  useEffect(() => {
    if (currentStock <= 0) {
      setQuantity(1);
    } else if (quantity > Math.min(5, currentStock)) {
      setQuantity(Math.min(5, currentStock));
    }
  }, [currentStock, quantity]);

  // Helper to check stock for a specific size under current color
  const getStockForSize = (size: string): number => {
    const variant = product.variants.find(
      (v) => v.colorId === selectedColor.id && v.size === size
    );
    if (!variant) return 0;
    if (!mounted) return seedInventory[variant.id]?.stock ?? 0;

    const localInv = getStorageItem<Record<string, { stock: number }>>(
      STORAGE_KEYS.INVENTORY,
      {}
    );
    return localInv[variant.id]?.stock ?? seedInventory[variant.id]?.stock ?? 0;
  };

  const handleAddToBag = () => {
    if (!currentVariant || currentStock <= 0) return;

    const result = addItem(product.id, currentVariant.id, quantity);
    if (result.success) {
      setIsJustAdded(true);
      setTimeout(() => setIsJustAdded(false), 2000);

      toast.success(t("addedToBag"), {
        description: `${product.name} — ${isId ? selectedColor.label.id : selectedColor.label.en} (${selectedSize}) x ${quantity}`,
        action: {
          label: t("viewBag"),
          onClick: () => openDrawer(),
        },
      });

      onAddedToBag?.();
    } else {
      toast.error(result.message || (isId ? "Gagal menambahkan ke bag." : "Failed to add to bag."));
    }
  };

  const handleBuyNow = () => {
    if (!currentVariant || currentStock <= 0) return;

    if (typeof window !== "undefined") {
      sessionStorage.setItem(
        "fko:buy_now",
        JSON.stringify({
          productId: product.id,
          variantId: currentVariant.id,
          quantity,
        })
      );
    }

    router.push(
      `/checkout?buyNow=true&productId=${product.id}&variantId=${currentVariant.id}&quantity=${quantity}`
    );
  };

  const inWishlist = mounted && isWishlistHydrated ? isInWishlist(product.id) : false;

  // Hydration skeleton (D-37: Fixed dimension skeleton until hydrated, no layout shift)
  if (!mounted) {
    return (
      <div className="space-y-6 animate-pulse" aria-hidden="true">
        <div className="h-4 bg-fko-border-grey/50 w-24 rounded-xs" />
        <div className="flex gap-2">
          <div className="w-8 h-8 rounded-full bg-fko-border-grey/50" />
          <div className="w-8 h-8 rounded-full bg-fko-border-grey/50" />
        </div>
        <div className="h-4 bg-fko-border-grey/50 w-20 rounded-xs" />
        <div className="flex gap-2">
          <div className="w-12 h-10 bg-fko-border-grey/50 rounded-xs" />
          <div className="w-12 h-10 bg-fko-border-grey/50 rounded-xs" />
          <div className="w-12 h-10 bg-fko-border-grey/50 rounded-xs" />
        </div>
        <div className="h-12 bg-fko-border-grey/50 rounded-xs w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 1. Color Selection */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-semibold text-fko-charcoal uppercase tracking-wider">
            {t("color")}:{" "}
            <span className="font-normal text-fko-dark-grey capitalize">
              {isId ? selectedColor.label.id : selectedColor.label.en}
            </span>
          </span>
          <span className="text-[11px] text-fko-dark-grey">
            {product.colors.length} {t("colorOptions")}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {product.colors.map((c) => {
            const isSelected = c.id === selectedColor.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleColorSelect(c)}
                className={`relative flex items-center gap-2 px-3 py-1.5 rounded-xs border text-xs font-medium transition-all ${
                  isSelected
                    ? "border-fko-charcoal ring-1 ring-fko-charcoal bg-fko-off-white text-fko-charcoal"
                    : "border-fko-border-grey hover:border-fko-cool-grey text-fko-dark-grey bg-white"
                }`}
                title={isId ? c.label.id : c.label.en}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-fko-border-grey/80 shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span>{isId ? c.label.id : c.label.en}</span>
                {isSelected && <Check className="w-3 h-3 text-fko-charcoal ml-0.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Size Selection & Modal Triggers */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-semibold text-fko-charcoal uppercase tracking-wider">
            {t("size")}: <span className="font-normal text-fko-dark-grey">{selectedSize}</span>
          </span>

          <div className="flex items-center gap-3">
            {onOpenSizeGuide && (
              <button
                type="button"
                onClick={onOpenSizeGuide}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-fko-dark-grey hover:text-fko-charcoal underline underline-offset-2"
              >
                <Ruler className="w-3 h-3" />
                <span>{t("sizeGuide")}</span>
              </button>
            )}
            {onOpenCareGuide && (
              <button
                type="button"
                onClick={onOpenCareGuide}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-fko-dark-grey hover:text-fko-charcoal underline underline-offset-2"
              >
                <Droplets className="w-3 h-3" />
                <span>{t("careGuide")}</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
          {availableSizes.map((size) => {
            const sizeStock = getStockForSize(size);
            const isOutOfStock = sizeStock <= 0;
            const isSelected = size === selectedSize;

            return (
              <button
                key={size}
                type="button"
                disabled={isOutOfStock}
                onClick={() => setSelectedSize(size)}
                className={`relative py-3 px-2 rounded-xs border text-xs font-semibold tracking-wider transition-all flex flex-col items-center justify-center gap-1 ${
                  isOutOfStock
                    ? "border-fko-border-grey/50 bg-fko-off-white/40 text-fko-dark-grey cursor-not-allowed line-through"
                    : isSelected
                    ? "border-fko-charcoal bg-fko-charcoal text-white shadow-xs"
                    : "border-fko-border-grey bg-white text-fko-charcoal hover:border-fko-charcoal"
                }`}
              >
                <span>{size}</span>
                {isOutOfStock ? (
                  <span className="text-[9px] uppercase font-normal no-underline text-red-500">
                    {t("soldOut")}
                  </span>
                ) : sizeStock <= 5 ? (
                  <span
                    className={`text-[9px] font-normal ${
                      isSelected ? "text-amber-200" : "text-amber-600"
                    }`}
                  >
                    {t("onlyLeft", { count: sizeStock })}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Live Stock Status Banner (D-18 & D-37) */}
      <div className="p-3 bg-fko-off-white border border-fko-border-grey/80 rounded-xs flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          {currentStock <= 0 ? (
            <>
              <AlertCircle className="w-4 h-4 text-red-600" />
              <span className="font-semibold text-red-600">{t("outOfStock")}</span>
            </>
          ) : currentStock <= 5 ? (
            <>
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span className="font-semibold text-amber-700">
                {t("onlyLeft", { count: currentStock })}
              </span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="font-medium text-fko-charcoal">{t("inStock")}</span>
            </>
          )}
        </div>
        <span className="text-[11px] text-fko-dark-grey">
          SKU: {currentVariant ? currentVariant.sku : product.sku}
        </span>
      </div>

      {/* 4. Quantity & Action Buttons */}
      <div className="space-y-3">
        {currentStock > 0 && (
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-fko-charcoal uppercase tracking-wider">
              {t("quantity")}:
            </span>
            <div className="inline-flex items-center border border-fko-border-grey rounded-xs bg-white">
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                disabled={quantity <= 1}
                className="px-3 py-1.5 text-xs font-bold text-fko-charcoal hover:bg-fko-off-white disabled:opacity-30"
                aria-label="-"
              >
                -
              </button>
              <span className="px-4 py-1.5 text-xs font-semibold text-fko-charcoal min-w-[36px] text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.min(Math.min(5, currentStock), prev + 1))}
                disabled={quantity >= Math.min(5, currentStock)}
                className="px-3 py-1.5 text-xs font-bold text-fko-charcoal hover:bg-fko-off-white disabled:opacity-30"
                aria-label="+"
              >
                +
              </button>
            </div>
            <span className="text-[11px] text-fko-dark-grey">
              ({t("maxPerOrder", { count: Math.min(5, currentStock) })})
            </span>
          </div>
        )}

        {/* Primary Action Buttons: Buy Now & Add to Bag */}
        <div className="space-y-2.5 pt-2">
          {/* 1. Buy Now (Direct to Checkout without touching Bag) */}
          <button
            type="button"
            onClick={handleBuyNow}
            disabled={!isCartHydrated || currentStock <= 0}
            className="w-full py-3.5 px-6 bg-fko-charcoal text-white text-xs uppercase tracking-widest font-semibold rounded-xs hover:bg-black disabled:bg-fko-border-grey disabled:text-fko-dark-grey disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-xs active:scale-[0.99]"
          >
            <Zap className="w-4 h-4 fill-white text-white" />
            <span>{currentStock <= 0 ? t("outOfStock") : t("buyNow")}</span>
          </button>

          {/* 2. Add to Bag (Saves to Bag) & Wishlist */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleAddToBag}
              disabled={!isCartHydrated || currentStock <= 0}
              className={`flex-1 py-3 px-6 text-xs uppercase tracking-widest font-semibold rounded-xs transition-all flex items-center justify-center gap-2 border active:scale-[0.99] ${
                isJustAdded
                  ? "bg-emerald-700 text-white border-emerald-700"
                  : "border-fko-charcoal text-fko-charcoal hover:bg-fko-charcoal hover:text-white disabled:border-fko-border-grey disabled:text-fko-dark-grey disabled:cursor-not-allowed bg-white"
              }`}
            >
              {isJustAdded ? (
                <>
                  <Check className="w-4 h-4 text-white animate-in zoom-in-75 duration-200" />
                  <span>{t("savedToBag")}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>{currentStock <= 0 ? t("outOfStock") : t("addToBag")}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id, currentVariant?.id)}
              className={`p-3 rounded-xs border transition-colors ${
                inWishlist
                  ? "border-red-500 bg-red-50 text-red-600"
                  : "border-fko-border-grey bg-white text-fko-charcoal hover:bg-fko-off-white"
              }`}
              aria-label={inWishlist ? tWishlist("removeFromWishlist") : tWishlist("addToWishlist")}
              title={inWishlist ? tWishlist("removeFromWishlist") : tWishlist("addToWishlist")}
            >
              <Heart className={`w-5 h-5 ${inWishlist ? "fill-red-600" : ""}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
