"use client";

import React, { useEffect, useState } from "react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/shared/product-card";
import { getStorageItem, setStorageItem, STORAGE_KEYS } from "@/lib/storage";
import { useTranslations } from "next-intl";

interface RecentlyViewedProps {
  currentSlug: string;
}

export function RecentlyViewed({ currentSlug }: RecentlyViewedProps) {
  const t = useTranslations("product");
  const [recentProducts, setRecentProducts] = useState<(typeof products)[0][]>([]);

  useEffect(() => {
    // 1. Get current recent slugs from storage
    const storedSlugs = getStorageItem<string[]>(STORAGE_KEYS.RECENT, []);

    // 2. Prepend current slug, deduplicate, max 6 (D-35 / Feature Spec §4)
    const filtered = storedSlugs.filter((s) => s !== currentSlug);
    const updatedSlugs = [currentSlug, ...filtered].slice(0, 6);
    setStorageItem(STORAGE_KEYS.RECENT, updatedSlugs);

    // 3. Populate products to display (excluding current product being viewed)
    const displayed = updatedSlugs
      .filter((s) => s !== currentSlug)
      .map((s) => products.find((p) => p.slug === s))
      .filter((p): p is (typeof products)[0] => p !== undefined)
      .slice(0, 4);

    setRecentProducts(displayed);
  }, [currentSlug]);

  if (recentProducts.length === 0) return null;

  return (
    <section className="py-12 border-t border-fko-border-grey">
      <div className="flex items-end justify-between mb-8">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-fko-dark-grey">
            {t("recentlyViewedEyebrow")}
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal mt-1">
            {t("recentlyViewed")}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {recentProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
