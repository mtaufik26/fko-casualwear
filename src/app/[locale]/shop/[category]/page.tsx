import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { categories, products } from "@/data";
import { ShopCatalog } from "@/features/catalog/shop-catalog";
import { JsonLd } from "@/components/shared/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return categories.map((cat) => ({
    category: cat.slug,
  }));
}

interface CategoryPageProps {
  params: Promise<{
    locale: string;
    category: string;
  }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { locale, category: categorySlug } = await params;
  const category = categories.find((c) => c.slug === categorySlug);
  const isId = locale === "id";

  if (!category) {
    return buildPageMetadata({
      locale,
      path: `/shop/${categorySlug}`,
      title: isId ? "Kategori Tidak Ditemukan" : "Category Not Found",
      description: isId ? "Kategori produk tidak ditemukan." : "Product category not found.",
      noIndex: true,
    });
  }

  return buildPageMetadata({
    locale,
    path: `/shop/${category.slug}`,
    title: category.name[isId ? "id" : "en"],
    description: category.description[isId ? "id" : "en"],
    image: category.image,
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { locale, category: categorySlug } = await params;
  const category = categories.find((c) => c.slug === categorySlug);

  if (!category) {
    notFound();
  }

  const tCommon = await getTranslations({ locale, namespace: "common" });
  const isId = locale === "id";
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tCommon("home"), path: "" },
    { name: tCommon("shop"), path: "/shop" },
    { name: category.name[isId ? "id" : "en"], path: `/shop/${category.slug}` },
  ]);

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16">
      <JsonLd data={breadcrumbJsonLd} />
      <ShopCatalog
        initialProducts={products}
        allProducts={products}
        initialCategory={category.id}
        showHeaderAndBreadcrumb={true}
        locale={locale}
      />
    </main>
  );
}
