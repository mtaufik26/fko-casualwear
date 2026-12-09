"use client";

import React from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { ArrowLeft, ShoppingBag, Compass, Search } from "lucide-react";

export default function LocalizedNotFound() {
  const t = useTranslations("notFound");
  const tCommon = useTranslations("common");

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 flex items-center justify-center">
      <div className="max-w-xl w-full text-center bg-white border border-fko-border-grey rounded-xs p-8 sm:p-12 shadow-xs">
        {/* Visual 404 Badge */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-fko-off-white border border-fko-border-grey text-fko-charcoal font-heading text-xl font-bold tracking-widest mb-6">
          {t("code")}
        </div>

        {/* Heading & Subtitle */}
        <p className="text-xs uppercase tracking-widest text-fko-dark-grey font-semibold mb-2">
          {t("resourceNotFound")}
        </p>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-fko-charcoal tracking-tight mb-3">
          {t("title")}
        </h1>
        <p className="text-sm text-fko-dark-grey max-w-md mx-auto leading-relaxed mb-8">
          {t("subtitle")}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-fko-dark-grey transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("backHome")}
          </Link>
          <Link
            href="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-fko-charcoal border border-fko-border-grey text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-fko-off-white transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            {t("exploreCatalog")}
          </Link>
          <Link
            href="/collections"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-fko-dark-grey border border-fko-border-grey text-xs uppercase tracking-wider font-semibold rounded-xs hover:text-fko-charcoal hover:bg-fko-off-white transition-colors"
          >
            <Compass className="w-4 h-4" />
            {t("viewCollections")}
          </Link>
        </div>

        {/* Popular Categories Shortcut */}
        <div className="pt-6 border-t border-fko-border-grey/70">
          <p className="text-[11px] uppercase tracking-wider text-fko-dark-grey font-medium mb-3">
            {t("popularCategories")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
            <Link
              href="/shop/t-shirts"
              className="px-3 py-1.5 rounded-xs bg-fko-off-white hover:bg-fko-border-grey/50 text-fko-charcoal font-medium transition-colors"
            >
              T-Shirts
            </Link>
            <Link
              href="/shop/shirts"
              className="px-3 py-1.5 rounded-xs bg-fko-off-white hover:bg-fko-border-grey/50 text-fko-charcoal font-medium transition-colors"
            >
              Shirts
            </Link>
            <Link
              href="/shop/pants"
              className="px-3 py-1.5 rounded-xs bg-fko-off-white hover:bg-fko-border-grey/50 text-fko-charcoal font-medium transition-colors"
            >
              Pants
            </Link>
            <Link
              href="/shop/outerwear"
              className="px-3 py-1.5 rounded-xs bg-fko-off-white hover:bg-fko-border-grey/50 text-fko-charcoal font-medium transition-colors"
            >
              Outerwear
            </Link>
            <Link
              href="/search"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xs bg-fko-off-white hover:bg-fko-border-grey/50 text-fko-dark-grey transition-colors"
            >
              <Search className="w-3 h-3" />
              {tCommon("search")}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

