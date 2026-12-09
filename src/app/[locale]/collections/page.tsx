import React from "react";
import type { Metadata } from "next";
import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { collections } from "@/data/collections";
import { CollectionCard } from "@/components/shared/collection-card";
import { JsonLd } from "@/components/shared/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { ChevronRight } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "collections" });
  const isId = locale === "id";
  return buildPageMetadata({
    locale,
    path: "/collections",
    title: t("metaTitle"),
    description: isId
      ? "Daftar kurasi edisi musiman FKO (Collection 01, 02, 03)."
      : "Curated seasonal editions by FKO (Collection 01, 02, 03).",
  });
}

export default async function CollectionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "collections" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tCommon("home"), path: "" },
    { name: tCommon("collections"), path: "/collections" },
  ]);

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6">
      <JsonLd data={breadcrumbJsonLd} />
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-fko-dark-grey overflow-x-auto whitespace-nowrap">
        <Link href="/" className="hover:text-fko-charcoal transition-colors">
          {tCommon("home")}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="font-semibold text-fko-charcoal">{tCommon("collections")}</span>
      </nav>

      {/* Header */}
      <div className="border-b border-fko-border-grey pb-6">
        <h1 className="font-heading font-bold text-3xl sm:text-4xl text-fko-charcoal tracking-tight">
          {t("title")}
        </h1>
        <p className="text-xs sm:text-sm text-fko-dark-grey max-w-xl mt-2 leading-relaxed">
          {t("description")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {collections.map((col) => (
          <CollectionCard key={col.id} collection={col} />
        ))}
      </div>
    </main>
  );
}
