import React from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { products } from "@/data/products";
import { ShopCatalog } from "@/features/catalog/shop-catalog";
import { JsonLd } from "@/components/shared/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isId = locale === "id";

  return buildPageMetadata({
    locale,
    path: "/shop",
    title: isId ? "Semua Produk" : "Shop All Products",
    description: isId
      ? "Jelajahi seluruh koleksi pakaian kasual pria FKO yang terkurasi."
      : "Explore the complete curated FKO minimalist menswear catalog.",
  });
}

interface ShopPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default async function ShopPage({ params }: ShopPageProps) {
  const { locale } = await params;
  const tCommon = await getTranslations({ locale, namespace: "common" });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tCommon("home"), path: "" },
    { name: tCommon("shop"), path: "/shop" },
  ]);

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16">
      <JsonLd data={breadcrumbJsonLd} />
      <ShopCatalog
        initialProducts={products}
        allProducts={products}
        showHeaderAndBreadcrumb={true}
        locale={locale}
      />
    </main>
  );
}
