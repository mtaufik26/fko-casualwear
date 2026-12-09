"use client";

import React, { useState } from "react";
import { Link } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
// TEMP DISABLED DEMO: import { RotateCcw, AlertTriangle } from "lucide-react";
// TEMP DISABLED DEMO: import { resetAllDemoData } from "@/lib/storage";
// TEMP DISABLED DEMO: import { useEscapeKey } from "@/lib/use-escape-key";
import { categories } from "@/data/categories";
import { BrandLogo } from "@/components/shared/brand-logo";

export function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale() as "id" | "en";
  /* TEMP DISABLED DEMO:
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEscapeKey(showResetConfirm, () => setShowResetConfirm(false));

  const handleReset = () => {
    resetAllDemoData();
    setShowResetConfirm(false);
    window.location.reload();
  };
  */

  const isId = locale === "id";

  return (
    <footer className="w-full bg-fko-charcoal text-white pt-16 pb-12 border-t border-fko-dark-900 mt-auto">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Col (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo variant="horizontal-white" className="h-7 w-auto" />
            <p className="text-xs uppercase tracking-widest text-fko-cool-grey font-medium">
              {t("brandTagline")}
            </p>
            <p className="text-xs text-fko-cool-grey leading-relaxed max-w-sm">
              {t("brandDescription")}
            </p>
            {/* TEMP DISABLED DEMO:
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                className="inline-flex items-center gap-2 text-xs font-medium text-fko-cool-grey hover:text-white transition-colors border border-white/20 px-3 py-1.5 rounded-sm"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t("resetDemoButton")}</span>
              </button>
            </div>
            */}
          </div>

          {/* Shop Categories Col (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-widest text-white font-semibold">
              {t("shopCategories")}
            </p>
            <ul className="space-y-2 text-xs text-fko-cool-grey">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/shop/${cat.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {isId ? cat.name.id : cat.name.en}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/shop" className="text-white hover:underline">
                  {t("allProductsLink")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Editorial & About Col (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-xs uppercase tracking-widest text-white font-semibold">
              {t("brandAndStory")}
            </p>
            <ul className="space-y-2 text-xs text-fko-cool-grey">
              <li>
                <Link href="/collections" className="hover:text-white transition-colors">
                  {t("editionCollections")}
                </Link>
              </li>
              <li>
                <Link href="/lookbook" className="hover:text-white transition-colors">
                  {t("lookbook")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  {t("aboutFko")}
                </Link>
              </li>
              <li>
                <Link href="/about/story" className="hover:text-white transition-colors">
                  {t("ourStory")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer & Account Col (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-xs uppercase tracking-widest text-white font-semibold">
              {t("myOrders")}
            </p>
            <ul className="space-y-2 text-xs text-fko-cool-grey">
              {/* TEMP DISABLED DEMO:
              <li>
                <Link href="/demo-info" className="hover:text-white transition-colors font-medium">
                  {t("portfolioInfo")}
                </Link>
              </li>
              */}
              <li>
                <Link href="/orders" className="hover:text-white transition-colors">
                  {t("myOrders")}
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-white transition-colors">
                  {t("wishlist")}
                </Link>
              </li>
              <li>
                <Link href="/bag" className="hover:text-white transition-colors">
                  {t("shoppingBag")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Mandatory Transparency Notice */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-fko-cool-grey">
          <p className="text-center md:text-left">
            {t("transparencyDisclaimer", { year: new Date().getFullYear() })}
          </p>
          {/* TEMP DISABLED DEMO:
          <div className="flex items-center gap-4 text-center">
            <Link href="/demo-info" className="hover:text-white underline">
              {t("transparencyLink")}
            </Link>
          </div>
          */}
        </div>
      </div>

      {/* TEMP DISABLED DEMO: Reset Demo Data Confirmation Dialog
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-reset-dialog-title"
        >
          <div className="bg-white text-fko-charcoal max-w-md w-full p-6 rounded-sm shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-amber-600">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3 id="footer-reset-dialog-title" className="font-heading font-bold text-lg text-fko-charcoal">
                {t("resetDialogTitle")}
              </h3>
            </div>
            <p className="text-xs text-fko-dark-grey leading-relaxed">
              {t("resetDialogDesc")}
            </p>
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-fko-border-grey">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 text-xs font-semibold text-fko-dark-grey hover:text-fko-charcoal transition-colors"
              >
                {t("resetCancel")}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 text-xs font-semibold bg-fko-charcoal text-white rounded-sm hover:bg-black transition-colors"
              >
                {t("resetConfirm")}
              </button>
            </div>
          </div>
        </div>
      )}
      */}
    </footer>
  );
}
