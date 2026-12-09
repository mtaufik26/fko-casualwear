"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import { collections, products } from "@/data";
import { CollectionId } from "@/types";
import { formatCurrency, formatApproximateUSD } from "@/lib/utils";
import { buildLookbookTrail } from "@/lib/navigation";
import { ContextualBreadcrumb } from "@/components/shared/breadcrumb";
import { ArrowRight } from "lucide-react";

type FilterEdition = "all" | CollectionId;

interface LookEntry {
  id: string;
  collectionId: CollectionId;
  imageSrc: string;
  labelKey: "look1Label" | "look2Label" | "look3Label" | "look4Label" | "look5Label" | "look6Label";
  descKey: "look1Desc" | "look2Desc" | "look3Desc" | "look4Desc" | "look5Desc" | "look6Desc";
  productIds: string[];
}

const LOOK_ENTRIES: LookEntry[] = [
  {
    id: "look-01",
    collectionId: "collection-01",
    imageSrc: "/images/collections/collection-01/lookbook-01.svg",
    labelKey: "look1Label",
    descKey: "look1Desc",
    productIds: ["TS-01", "PN-01", "AC-01"],
  },
  {
    id: "look-02",
    collectionId: "collection-01",
    imageSrc: "/images/collections/collection-01/lookbook-02.svg",
    labelKey: "look2Label",
    descKey: "look2Desc",
    productIds: ["SH-01", "OW-01", "TS-03"],
  },
  {
    id: "look-03",
    collectionId: "collection-02",
    imageSrc: "/images/collections/collection-02/lookbook-01.svg",
    labelKey: "look3Label",
    descKey: "look3Desc",
    productIds: ["SH-03", "PN-03", "AC-02"],
  },
  {
    id: "look-04",
    collectionId: "collection-02",
    imageSrc: "/images/collections/collection-02/lookbook-02.svg",
    labelKey: "look4Label",
    descKey: "look4Desc",
    productIds: ["TS-06", "HD-02", "OW-03"],
  },
  {
    id: "look-05",
    collectionId: "collection-03",
    imageSrc: "/images/collections/collection-03/lookbook-01.svg",
    labelKey: "look5Label",
    descKey: "look5Desc",
    productIds: ["HD-03", "PN-04", "AC-04"],
  },
  {
    id: "look-06",
    collectionId: "collection-03",
    imageSrc: "/images/collections/collection-03/lookbook-02.svg",
    labelKey: "look6Label",
    descKey: "look6Desc",
    productIds: ["OW-04", "TS-07", "PN-05"],
  },
];

export function LookbookClient() {
  const t = useTranslations("lookbook");
  const tCommon = useTranslations("common");
  const tAbout = useTranslations("about");
  const locale = useLocale() as "id" | "en";
  const isId = locale === "id";

  const [activeEdition, setActiveEdition] = useState<FilterEdition>("all");

  const filteredLooks = useMemo(() => {
    if (activeEdition === "all") return LOOK_ENTRIES;
    return LOOK_ENTRIES.filter((look) => look.collectionId === activeEdition);
  }, [activeEdition]);

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-6 sm:space-y-5 sm:space-y-6">
      {/* Breadcrumb Navigation */}
      <ContextualBreadcrumb
        buildItems={(sp) =>
          buildLookbookTrail(sp?.get("from"), {
            home: tCommon("home"),
            about: tAbout("title"),
            story: tAbout("storyTitle"),
            collections: tCommon("collections"),
            lookbook: t("title"),
          })
        }
      />

      {/* Editorial Header */}
      <header className="border-b border-fko-border-grey pb-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-heading font-bold text-3xl sm:text-4xl text-fko-charcoal tracking-tight">
              {t("heroTitle")}
            </h1>
            <p className="text-xs sm:text-sm text-fko-dark-grey leading-relaxed">
              {t("heroSubtitle")}
            </p>
          </div>
        </div>
      </header>

      {/* Edition Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setActiveEdition("all")}
          className={`px-4 py-2 text-xs font-semibold rounded-xs border whitespace-nowrap transition-colors cursor-pointer ${
            activeEdition === "all"
              ? "bg-fko-charcoal text-white border-fko-charcoal"
              : "bg-white text-fko-dark-grey border-fko-border-grey hover:border-fko-charcoal"
          }`}
        >
          {t("filterAll")} ({LOOK_ENTRIES.length})
        </button>
        {collections.map((col) => {
          const count = LOOK_ENTRIES.filter((l) => l.collectionId === col.id).length;
          return (
            <button
              key={col.id}
              type="button"
              onClick={() => setActiveEdition(col.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-xs border whitespace-nowrap transition-colors cursor-pointer ${
                activeEdition === col.id
                  ? "bg-fko-charcoal text-white border-fko-charcoal"
                  : "bg-white text-fko-dark-grey border-fko-border-grey hover:border-fko-charcoal"
              }`}
            >
              {col.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Lookbook Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredLooks.map((look) => {
          const col = collections.find((c) => c.id === look.collectionId);
          const featuredProducts = look.productIds
            .map((id) => products.find((p) => p.id === id))
            .filter((p): p is (typeof products)[number] => p !== undefined);

          return (
            <article
              key={look.id}
              className="bg-white border border-fko-border-grey rounded-xs overflow-hidden flex flex-col"
            >
              {/* Lookbook Visual Frame */}
              <div className="relative aspect-[4/5] w-full bg-fko-off-white border-b border-fko-border-grey">
                <Image
                  src={look.imageSrc}
                  alt={t(look.labelKey)}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs border border-fko-border-grey px-2.5 py-1 rounded-xs text-[10px] font-mono font-semibold text-fko-charcoal uppercase tracking-wider">
                  {col?.name}
                </div>
                <div className="absolute bottom-3 left-3 bg-fko-charcoal/85 text-white px-2.5 py-1 rounded-xs text-[10px] font-medium">
                  {t("placeholderBadge")}
                </div>
              </div>

              {/* Look Narrative + Featured Pieces */}
              <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-heading font-bold text-lg text-fko-charcoal">
                      {t(look.labelKey)}
                    </h2>
                    {col && (
                      <Link
                        href={`/collections/${col.slug}`}
                        className="text-[11px] font-semibold text-fko-dark-grey hover:text-fko-charcoal hover:underline inline-flex items-center gap-1 shrink-0"
                      >
                        <span>{t("viewEdition")}</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                  <p className="text-xs text-fko-dark-grey leading-relaxed">
                    {t(look.descKey)}
                  </p>
                </div>

                {/* Shop the Look Garments */}
                <div className="pt-4 border-t border-fko-border-grey space-y-2.5">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-fko-dark-grey">
                    {t("shopTheLook")}
                  </p>
                  <div className="space-y-2">
                    {featuredProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}?from=lookbook`}
                        className="flex items-center justify-between gap-3 p-2.5 bg-fko-off-white/70 border border-fko-border-grey rounded-xs hover:border-fko-charcoal transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-10 h-12 bg-white border border-fko-border-grey rounded-xs overflow-hidden shrink-0">
                            <Image
                              src={
                                product.images[0]?.src ??
                                "/images/fallback/product-fallback.svg"
                              }
                              alt={product.name}
                              fill
                              sizes="40px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-fko-charcoal truncate group-hover:underline">
                              {product.name}
                            </p>
                            <p className="text-[11px] text-fko-dark-grey">
                              {product.materials[isId ? "id" : "en"]}
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-xs font-bold text-fko-charcoal block">
                            {formatCurrency(product.price)}
                          </span>
                          <span className="text-[10px] text-fko-dark-grey block">
                            ≈ {formatApproximateUSD(product.price)}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}

