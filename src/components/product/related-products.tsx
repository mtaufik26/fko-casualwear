"use client";

import React from "react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/shared/product-card";
import { useTranslations } from "next-intl";

interface RelatedProductsProps {
  relatedProductIds: string[];
  currentProductId: string;
}

export function RelatedProducts({
  relatedProductIds,
  currentProductId,
}: RelatedProductsProps) {
  const t = useTranslations("product");

  // Fetch the curated 4 related products
  const curatedProducts = React.useMemo(() => {
    return relatedProductIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is (typeof products)[0] => p !== undefined && p.id !== currentProductId)
      .slice(0, 4);
  }, [relatedProductIds, currentProductId]);

  if (curatedProducts.length === 0) return null;

  return (
    <section className="py-12 border-t border-fko-border-grey">
      <div className="flex items-end justify-between mb-8">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-fko-dark-grey">
            {t("relatedProductsEyebrow")}
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal mt-1">
            {t("relatedProducts")}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {curatedProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
