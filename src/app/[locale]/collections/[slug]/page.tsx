import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { collections, products } from "@/data";
import { ProductCard } from "@/components/shared/product-card";
import { JsonLd } from "@/components/shared/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { ChevronRight } from "lucide-react";

export function generateStaticParams() {
  return collections.map((col) => ({
    slug: col.slug,
  }));
}

interface CollectionPageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const col = collections.find((c) => c.slug === slug);
  const isId = locale === "id";

  if (!col) {
    return buildPageMetadata({
      locale,
      path: `/collections/${slug}`,
      title: isId ? "Koleksi Tidak Ditemukan" : "Collection Not Found",
      description: isId ? "Koleksi tidak ditemukan." : "Collection not found.",
      noIndex: true,
    });
  }

  const desc = isId ? col.description.id : col.description.en;

  return buildPageMetadata({
    locale,
    path: `/collections/${col.slug}`,
    title: col.name,
    description: desc,
    image: col.coverImage,
  });
}

export default async function CollectionDetailPage({ params }: CollectionPageProps) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "collections" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const col = collections.find((c) => c.slug === slug);

  if (!col) {
    notFound();
  }

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tCommon("home"), path: "" },
    { name: tCommon("collections"), path: "/collections" },
    { name: col.name, path: `/collections/${col.slug}` },
  ]);

  const isId = locale === "id";
  const theme = isId ? col.theme.id : col.theme.en;
  const desc = isId ? col.description.id : col.description.en;
  const collectionProducts = products.filter((p) => p.collectionId === col.id);

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-6 sm:space-y-5 sm:space-y-6">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-fko-dark-grey overflow-x-auto whitespace-nowrap">
        <Link href="/" className="hover:text-fko-charcoal transition-colors">
          {tCommon("home")}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <Link href="/collections" className="hover:text-fko-charcoal transition-colors">
          {tCommon("collections")}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="font-semibold text-fko-charcoal">{col.name}</span>
      </nav>

      {/* Hero Banner */}
      <div className="relative w-full aspect-[2/1] sm:aspect-[21/9] bg-fko-charcoal border border-fko-border-grey rounded-xs overflow-hidden flex items-center">
        <Image
          src={`/images/collections/${col.slug}/${col.edition}-cover.svg`}
          alt={col.name}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40 mix-blend-luminosity"
        />
        <div className="relative z-10 max-w-xl p-6 sm:p-12 space-y-3 text-white">
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-fko-dark-grey">
            {t("edition", { edition: col.edition })} • {theme}
          </span>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
            {col.name}
          </h1>
          <p className="text-xs sm:text-sm text-fko-border-grey leading-relaxed">
            {desc}
          </p>
        </div>
      </div>

      {/* Products in this Collection */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-fko-border-grey pb-4">
          <div>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-fko-charcoal">
              {t("productsInEdition")}
            </h2>
            <p className="text-xs text-fko-dark-grey mt-0.5">
              {t("showingCuratedProducts", { count: collectionProducts.length })}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {collectionProducts.map((p, idx) => (
            <ProductCard
              key={p.id}
              product={p}
              priorityImage={idx < 4}
              hrefQuery={`from=collection&collection=${col.slug}`}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
