import React from "react";
import type { Metadata } from "next";
import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { products } from "@/data/products";
import { ShopCatalog } from "@/features/catalog/shop-catalog";
import { buildPageMetadata } from "@/lib/seo";
import { Search, ChevronRight } from "lucide-react";

interface SearchPageProps {
  params: Promise<{
    locale: string;
  }>;
  searchParams: Promise<{
    q?: string;
  }>;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isId = locale === "id";
  return buildPageMetadata({
    locale,
    path: "/search",
    title: isId ? "Hasil Pencarian" : "Search Results",
    description: isId ? "Hasil pencarian produk di katalog FKO." : "Search products in the FKO catalog.",
    noIndex: true,
    followOnNoIndex: true,
  });
}

export default async function SearchPage({ params, searchParams }: SearchPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "search" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();

  const matchedProducts = products.filter((p) => {
    if (!query) return true;
    const matchName = p.name.toLowerCase().includes(query);
    const matchCategory = p.categoryId.toLowerCase().includes(query);
    const matchCollection = p.collectionId.toLowerCase().includes(query);
    const matchColor = p.colors.some(
      (c) => c.label.id.toLowerCase().includes(query) || c.label.en.toLowerCase().includes(query)
    );
    const matchMaterial =
      p.materials.id.toLowerCase().includes(query) || p.materials.en.toLowerCase().includes(query);

    return matchName || matchCategory || matchCollection || matchColor || matchMaterial;
  });

  const isId = locale === "id";

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-fko-dark-grey overflow-x-auto whitespace-nowrap">
        <Link href="/" className="hover:text-fko-charcoal transition-colors">
          {tCommon("home")}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <Link href="/shop" className="hover:text-fko-charcoal transition-colors">
          {tCommon("shop")}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="font-semibold text-fko-charcoal">{t("breadcrumb")}</span>
      </nav>

      {/* Search Header */}
      <div className="border-b border-fko-border-grey pb-6">
        <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-fko-dark-grey flex items-center gap-1.5">
          <Search className="w-3.5 h-3.5" /> {t("title")}
        </span>
        <h1 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal tracking-tight mt-1">
          {query ? (
            t("resultsFor", { query: q })
          ) : (
            t("allCatalogTitle")
          )}
        </h1>
        <p className="text-xs text-fko-dark-grey mt-1">
          {t("foundProducts", { count: matchedProducts.length })}
        </p>
      </div>

      <ShopCatalog
        initialProducts={matchedProducts}
        locale={locale}
        productHrefQuery={
          q.trim() ? `from=search&q=${encodeURIComponent(q.trim())}` : "from=search"
        }
      />
    </main>
  );
}
