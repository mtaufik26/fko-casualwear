import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Link, routing } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { categories, collections, products } from "@/data";
import { ProductCard } from "@/components/shared/product-card";
import { CategoryCard } from "@/components/shared/category-card";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isId = locale === "id";

  return buildPageMetadata({
    locale,
    path: "",
    title: {
      absolute: isId
        ? "FKO — Pakaian Kasual Pria Minimalis"
        : "FKO — Effortless Casual Refinement",
    },
    description: isId
      ? "Katalog pakaian kasual pria modern berdesain minimalis. Proyek demonstrasi portofolio e-commerce."
      : "Fictional modern menswear brand portfolio demonstration featuring minimalist casualwear.",
    image: "/images/campaign/hero-01.svg",
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as "id" | "en")) {
    notFound();
  }
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const isId = locale === "id";

  // 1. Featured Collection (Collection 02 editorial showcase, SEED-DATA-PLAN.md §3)
  const featuredCollection = collections.find((c) => c.id === "collection-02") || collections[1];

  // 2. New Arrivals (TS-07, HD-03, PN-04, OW-04 - exactly 4 products, no overlap)
  const newArrivalIds = ["TS-07", "HD-03", "PN-04", "OW-04"];
  const newArrivalProducts = newArrivalIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is (typeof products)[0] => p !== undefined);

  // 3. Featured Products (TS-03, SH-01, HD-01, PN-01 - exactly 4 products, no overlap)
  const featuredIds = ["TS-03", "SH-01", "HD-01", "PN-01"];
  const featuredProducts = featuredIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is (typeof products)[0] => p !== undefined);

  return (
    <main className="flex-1 space-y-12 sm:space-y-16 pb-16">
      {/* ======================================================== */}
      {/* 1. MAIN CAMPAIGN HERO (UI-UX Spec §8)                    */}
      {/* ======================================================== */}
      <section className="relative w-full aspect-[4/5] sm:aspect-[16/9] max-h-[750px] bg-fko-charcoal overflow-hidden flex items-center justify-center text-white text-center">
        <Image
          src="/images/campaign/hero-01.svg"
          alt="FKO Campaign Hero"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center opacity-[0.06] mix-blend-luminosity"
        />
        <div className="relative z-10 max-w-3xl px-6 py-12 flex flex-col items-center gap-5">
          <span className="text-[11px] sm:text-xs uppercase font-semibold tracking-[0.3em] text-fko-cool-grey">
            {isId ? "Koleksi 03 • Autumn / Daily Form" : "Collection 03 • Autumn / Daily Form"}
          </span>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-tight">
            {t("home.heroHeadline")}
          </h1>
          <p className="text-sm sm:text-base text-fko-border-grey max-w-xl font-normal leading-relaxed">
            {t("home.heroSubheadline")}
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/shop"
              className="px-6 py-3 bg-white text-fko-charcoal text-xs uppercase tracking-widest font-semibold rounded-xs hover:bg-fko-off-white transition-colors"
            >
              {t("home.shopNow")}
            </Link>
            <Link
              href="/collections/collection-03"
              className="px-6 py-3 border border-white text-white text-xs uppercase tracking-widest font-semibold rounded-xs hover:bg-white/10 transition-colors"
            >
              {t("home.exploreCollection")}
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. SHOP BY CATEGORY (6 Categories)                       */}
      {/* ======================================================== */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-fko-dark-grey">
              {t("home.collectionEyebrow")}
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal mt-1">
              {t("home.shopByCategory")}
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-semibold text-fko-charcoal hover:underline flex items-center gap-1"
          >
            {t("home.viewAll")} ({t("home.productsCount", { count: products.length })}){" "}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. FEATURED COLLECTION BANNER (Collection 02, split)     */}
      {/* ======================================================== */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 bg-fko-dark-900 border border-fko-border-grey rounded-xs overflow-hidden">
          <div className="md:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-3 text-white">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-fko-cool-grey">
              {t("home.featuredEditionEyebrow", { edition: featuredCollection.edition })}
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl tracking-tight">
              {featuredCollection.name}
            </h2>
            <p className="text-xs sm:text-sm text-fko-border-grey line-clamp-3 leading-relaxed max-w-xl">
              {isId ? featuredCollection.description.id : featuredCollection.description.en}
            </p>
            <div className="pt-2">
              <Link
                href={`/collections/${featuredCollection.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-fko-charcoal text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-fko-off-white transition-colors"
              >
                <span>{t("home.viewThisCollection")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
          <div className="md:col-span-5 relative aspect-[3/2] md:aspect-auto md:min-h-[260px] bg-fko-charcoal border-t md:border-t-0 md:border-l border-white/10">
            <Image
              src={`/images/collections/${featuredCollection.slug}/${featuredCollection.edition}-cover.svg`}
              alt={featuredCollection.name}
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover object-center opacity-80"
            />
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. NEW ARRIVALS (4 products from Collection 03)          */}
      {/* ======================================================== */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-fko-dark-grey">
              {t("home.newArrivalsEyebrow")}
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal mt-1">
              {t("home.newArrivals")}
            </h2>
          </div>
          <Link
            href="/shop?sort=newest"
            className="text-xs font-semibold text-fko-charcoal hover:underline flex items-center gap-1"
          >
            {t("home.viewAll")} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {newArrivalProducts.map((p, idx) => (
            <ProductCard key={p.id} product={p} priorityImage={idx < 2} />
          ))}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. FEATURED PRODUCTS (4 products, curated, no overlap)   */}
      {/* ======================================================== */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-fko-dark-grey">
              {t("home.editorsPickEyebrow")}
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal mt-1">
              {t("home.featuredProducts")}
            </h2>
          </div>
          <Link
            href="/shop?sort=featured"
            className="text-xs font-semibold text-fko-charcoal hover:underline flex items-center gap-1"
          >
            {t("home.viewAll")} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {featuredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. BRAND STORY (Editorial philosophy)                    */}
      {/* ======================================================== */}
      <section className="border-y border-fko-border-grey bg-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-fko-dark-grey">
            {t("home.fkoPhilosophy")}
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal tracking-tight">
            {t("home.philosophyHeading")}
          </h2>
          <p className="text-xs sm:text-sm text-fko-dark-grey leading-relaxed max-w-2xl mx-auto">
            {t("home.philosophyBody")}
          </p>
          <div className="pt-4">
            <Link
              href="/about/story"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-fko-charcoal hover:underline"
            >
              <span>{t("home.readFullStory")}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 7. LOOKBOOK PREVIEW                                      */}
      {/* ======================================================== */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-fko-dark-grey">
              {t("home.editorialEyebrow")}
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal mt-1">
              {t("home.lookbookTitle")}
            </h2>
          </div>
          <Link
            href="/lookbook"
            className="text-xs font-semibold text-fko-charcoal hover:underline flex items-center gap-1"
          >
            {t("home.viewAllPhotos")} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="relative aspect-[4/5] bg-fko-off-white border border-fko-border-grey rounded-xs overflow-hidden">
            <Image
              src="/images/collections/collection-03/lookbook-01.svg"
              alt="Lookbook 01"
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-cover object-center"
            />
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs text-[10px] font-semibold text-fko-charcoal px-2.5 py-1 rounded-xs">
              {t("home.look1Label")}
            </div>
          </div>

          <div className="relative aspect-[4/5] bg-fko-off-white border border-fko-border-grey rounded-xs overflow-hidden">
            <Image
              src="/images/collections/collection-03/lookbook-02.svg"
              alt="Lookbook 02"
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-cover object-center"
            />
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs text-[10px] font-semibold text-fko-charcoal px-2.5 py-1 rounded-xs">
              {t("home.look2Label")}
            </div>
          </div>

          <div className="relative aspect-[4/5] bg-fko-off-white border border-fko-border-grey rounded-xs overflow-hidden">
            <Image
              src="/images/collections/collection-03/03-cover.svg"
              alt="Lookbook 03"
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-cover object-center"
            />
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs text-[10px] font-semibold text-fko-charcoal px-2.5 py-1 rounded-xs">
              {t("home.look3Label")}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
