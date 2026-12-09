import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { collections } from "@/data/collections";
import { routing } from "@/i18n/routing";
import { formatCurrency } from "@/lib/utils";
import { JsonLd } from "@/components/shared/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { ProductBreadcrumb } from "@/components/shared/breadcrumb";
import { ProductGallery } from "@/components/product/product-gallery";
import { VariantSelectorWrapper } from "./variant-selector-wrapper";
import { ReviewSection } from "@/components/product/review-section";
import { RelatedProducts } from "@/components/product/related-products";
import { RecentlyViewed } from "@/components/product/recently-viewed";
import { ShieldCheck, Truck, RefreshCw } from "lucide-react";

interface ProductPageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of routing.locales) {
    for (const p of products) {
      params.push({ locale, slug: p.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = products.find((p) => p.slug === slug);
  const isId = locale === "id";

  if (!product) {
    return buildPageMetadata({
      locale,
      path: `/products/${slug}`,
      title: isId ? "Produk Tidak Ditemukan" : "Product Not Found",
      description: isId ? "Produk tidak ditemukan." : "Product not found.",
      noIndex: true,
    });
  }

  const desc = isId ? product.shortDescription.id : product.shortDescription.en;
  const image = product.images[0]?.src || "/images/fallback/product-fallback.svg";

  return buildPageMetadata({
    locale,
    path: `/products/${product.slug}`,
    title: product.name,
    description: desc,
    image,
  });
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "product" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tSearch = await getTranslations({ locale, namespace: "search" });
  const tLookbook = await getTranslations({ locale, namespace: "lookbook" });
  const tWishlist = await getTranslations({ locale, namespace: "wishlist" });
  const isId = locale === "id";

  const product = products.find((p) => p.slug === slug);
  if (!product) {
    notFound();
  }

  const category = categories.find((c) => c.id === product.categoryId);
  const collectionsMap = Object.fromEntries(collections.map((c) => [c.slug, c.name]));
  const categoryName = category ? category.name[isId ? "id" : "en"] : product.categoryId;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tCommon("home"), path: "" },
    { name: tCommon("shop"), path: "/shop" },
    { name: categoryName, path: category ? `/shop/${category.slug}` : "/shop" },
    { name: product.name, path: `/products/${product.slug}` },
  ]);

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-6 sm:space-y-5 sm:space-y-6">
      <JsonLd data={breadcrumbJsonLd} />
      {/* 1. Breadcrumb Navigation */}
      <ProductBreadcrumb
        categorySlug={category?.slug}
        categoryName={categoryName}
        productName={product.name}
        collectionsMap={collectionsMap}
        labels={{
          home: tCommon("home"),
          shop: tCommon("shop"),
          collections: tCommon("collections"),
          lookbook: tLookbook("title"),
          search: tSearch("breadcrumb"),
          wishlist: tWishlist("title"),
        }}
      />

      {/* 2. Main Product Section (2-Column Desktop Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
        {/* Left Column: Product Gallery (7 cols on Desktop) */}
        <div className="lg:col-span-7">
          <ProductGallery
            images={product.images}
            productName={product.name}
            currentLocale={locale}
          />
        </div>

        {/* Right Column: Information, Pricing, & Variant Selector (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-start space-y-6">
          {/* Header Info */}
          <div className="border-b border-fko-border-grey/70 pb-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-fko-dark-grey">
                {categoryName}
              </span>
              <span className="text-fko-border-grey">•</span>
              <span className="text-[10px] uppercase font-semibold text-fko-dark-grey">
                {product.sku}
              </span>
              {product.isNew && (
                <span className="ml-auto px-2 py-0.5 rounded-xs bg-fko-charcoal text-white text-[9px] uppercase font-semibold tracking-wider">
                  {t("newArrival")}
                </span>
              )}
            </div>

            <h1 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal tracking-tight">
              {product.name}
            </h1>

            <p className="font-heading font-semibold text-xl text-fko-charcoal mt-2">
              {formatCurrency(product.price)}
            </p>

            <p className="text-xs text-fko-dark-grey leading-relaxed mt-3">
              {isId ? product.shortDescription.id : product.shortDescription.en}
            </p>
          </div>

          {/* Client-Side Variant Selector with Modals */}
          <VariantSelectorWrapper product={product} currentLocale={locale} />

          {/* Value Propositions / Assurance Banners (Demo Transparency) */}
          <div className="p-4 bg-fko-off-white border border-fko-border-grey rounded-xs space-y-2.5 text-xs text-fko-dark-grey">
            <div className="flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-fko-charcoal shrink-0" />
              <span>
                {t("shippingAssurance")}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-fko-charcoal shrink-0" />
              <span>
                {t("materialAssurance")}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <RefreshCw className="w-4 h-4 text-fko-charcoal shrink-0" />
              <span>
                {t("localDataAssurance")}
              </span>
            </div>
          </div>

          {/* Accordion / Details Section */}
          <div className="border-t border-fko-border-grey divide-y divide-fko-border-grey text-xs">
            {/* 1. Full Description */}
            <details className="py-3.5 group cursor-pointer" open>
              <summary className="font-semibold text-fko-charcoal flex items-center justify-between select-none">
                <span>{t("descriptionStory")}</span>
                <span className="text-fko-dark-grey group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <p className="mt-3 text-fko-dark-grey leading-relaxed">
                {isId ? product.description.id : product.description.en}
              </p>
            </details>

            {/* 2. Highlights */}
            {product.highlights && product.highlights.length > 0 && (
              <details className="py-3.5 group cursor-pointer">
                <summary className="font-semibold text-fko-charcoal flex items-center justify-between select-none">
                  <span>{t("highlights")}</span>
                  <span className="text-fko-dark-grey group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <ul className="mt-3 space-y-1.5 list-disc list-inside text-fko-dark-grey">
                  {product.highlights.map((h, idx) => (
                    <li key={idx}>{isId ? h.id : h.en}</li>
                  ))}
                </ul>
              </details>
            )}

            {/* 3. Materials & Fit */}
            <details className="py-3.5 group cursor-pointer">
              <summary className="font-semibold text-fko-charcoal flex items-center justify-between select-none">
                <span>{t("materials")} & {t("fitAndSilhouette")}</span>
                <span className="text-fko-dark-grey group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <div className="mt-3 space-y-2 text-fko-dark-grey">
                <p>
                  <strong className="text-fko-charcoal">Material:</strong>{" "}
                  {isId ? product.materials.id : product.materials.en}
                </p>
                <p>
                  <strong className="text-fko-charcoal">Fit:</strong>{" "}
                  {isId ? product.fit.id : product.fit.en}
                </p>
                {product.modelMeasurements && (
                  <p>
                    <strong className="text-fko-charcoal">Model:</strong>{" "}
                    {isId ? product.modelMeasurements.id : product.modelMeasurements.en}
                  </p>
                )}
              </div>
            </details>

            {/* 4. Care Instructions */}
            <details className="py-3.5 group cursor-pointer">
              <summary className="font-semibold text-fko-charcoal flex items-center justify-between select-none">
                <span>{t("care")}</span>
                <span className="text-fko-dark-grey group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <p className="mt-3 text-fko-dark-grey leading-relaxed">
                {isId ? product.careInstructions.id : product.careInstructions.en}
              </p>
            </details>
          </div>
        </div>
      </div>

      {/* 3. Related Products Section */}
      <RelatedProducts
        relatedProductIds={product.relatedProductIds}
        currentProductId={product.id}
      />

      {/* 4. Customer Reviews Section */}
      <ReviewSection
        productId={product.id}
        productName={product.name}
        currentLocale={locale}
      />

      {/* 5. Recently Viewed Products Section */}
      <RecentlyViewed currentSlug={product.slug} />
    </main>
  );
}
