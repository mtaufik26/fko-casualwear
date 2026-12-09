"use client";

import React, { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { shippingServices } from "@/data";
import { STORAGE_KEYS, resetAllDemoData } from "@/lib/storage";
import { formatCurrency, formatApproximateUSD } from "@/lib/utils";
import { buildDemoInfoTrail } from "@/lib/navigation";
import { useEscapeKey } from "@/lib/use-escape-key";
import { ContextualBreadcrumb } from "@/components/shared/breadcrumb";
import { toast } from "sonner";
import {
  ChevronDown,
  CheckCircle2,
  XCircle,
  Database,
  Truck,
  RotateCcw,
  AlertTriangle,
  HelpCircle,
  X,
} from "lucide-react";

export function DemoInfoClient() {
  const t = useTranslations("demoInfo");
  const tCommon = useTranslations("common");
  const tAbout = useTranslations("about");
  const tDemo = useTranslations("demo");
  const locale = useLocale() as "id" | "en";
  const isId = locale === "id";

  const [showResetModal, setShowResetModal] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEscapeKey(showResetModal, () => setShowResetModal(false));

  const handleConfirmReset = () => {
    resetAllDemoData();
    setShowResetModal(false);
    toast.success(tDemo("resetSuccess"));
    window.location.reload();
  };

  const inScopeList = [
    t("inScope1"),
    t("inScope2"),
    t("inScope3"),
    t("inScope4"),
  ];

  const outOfScopeList = [
    t("outOfScope1"),
    t("outOfScope2"),
    t("outOfScope3"),
    t("outOfScope4"),
  ];

  const storageRows = [
    { key: STORAGE_KEYS.CART, desc: t("storageRowCart") },
    { key: STORAGE_KEYS.WISHLIST, desc: t("storageRowWishlist") },
    { key: STORAGE_KEYS.ORDERS, desc: t("storageRowOrders") },
    {
      key: `${STORAGE_KEYS.SESSION} / ${STORAGE_KEYS.CUSTOMERS}`,
      desc: t("storageRowAccount"),
    },
    { key: STORAGE_KEYS.INVENTORY, desc: t("storageRowInventory") },
    { key: STORAGE_KEYS.REVIEWS, desc: t("storageRowReviews") },
    { key: STORAGE_KEYS.LOCALE, desc: t("storageRowLocale") },
  ];

  const faqs = [
    { q: t("faq1Q"), a: t("faq1A") },
    { q: t("faq2Q"), a: t("faq2A") },
    { q: t("faq3Q"), a: t("faq3A") },
    { q: t("faq4Q"), a: t("faq4A") },
    { q: t("faq5Q"), a: t("faq5A") },
  ];

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-6 sm:space-y-5 sm:space-y-6">
      {/* Breadcrumb Navigation */}
      <ContextualBreadcrumb
        buildItems={(sp) =>
          buildDemoInfoTrail(sp?.get("from"), {
            home: tCommon("home"),
            contact: tCommon("contact"),
            about: tAbout("title"),
            story: tAbout("storyTitle"),
            demoInfo: t("title"),
          })
        }
      />

      {/* Header */}
      <header className="space-y-3 border-b border-fko-border-grey pb-6">
        <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-fko-dark-grey block">
          {t("eyebrow")}
        </span>
        <h1 className="font-heading font-bold text-3xl sm:text-4xl text-fko-charcoal tracking-tight">
          {t("heroTitle")}
        </h1>
        <p className="text-sm text-fko-dark-grey max-w-3xl leading-relaxed">
          {t("heroSubtitle")}
        </p>
      </header>

      {/* In-Scope vs Out-of-Scope Boundaries */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-4">
          <div className="flex items-center gap-2 text-emerald-700 border-b border-fko-border-grey pb-3">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <h2 className="text-xs uppercase tracking-wider font-bold text-fko-charcoal">
              {t("inScopeTitle")}
            </h2>
          </div>
          <ul className="space-y-2.5 text-xs text-fko-dark-grey leading-relaxed">
            {inScopeList.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-4">
          <div className="flex items-center gap-2 text-neutral-600 border-b border-fko-border-grey pb-3">
            <XCircle className="w-4 h-4 shrink-0" />
            <h2 className="text-xs uppercase tracking-wider font-bold text-fko-charcoal">
              {t("outOfScopeTitle")}
            </h2>
          </div>
          <ul className="space-y-2.5 text-xs text-fko-dark-grey leading-relaxed">
            {outOfScopeList.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-fko-dark-grey font-bold">✕</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Local Browser Storage Map */}
      <section className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-4">
        <div className="space-y-1 border-b border-fko-border-grey pb-4">
          <div className="flex items-center gap-2 text-fko-charcoal">
            <Database className="w-4 h-4" />
            <h2 className="text-sm font-heading font-bold uppercase tracking-wider">
              {t("storageTitle")}
            </h2>
          </div>
          <p className="text-xs text-fko-dark-grey">{t("storageDesc")}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-fko-border-grey text-[10px] uppercase tracking-wider text-fko-dark-grey">
                <th className="py-2.5 pr-4 font-semibold">{t("storageKeyCol")}</th>
                <th className="py-2.5 font-semibold">{t("storagePurposeCol")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-fko-border-grey/60">
              {storageRows.map((row) => (
                <tr key={row.key}>
                  <td className="py-3 pr-4 font-mono text-[11px] font-semibold text-fko-charcoal whitespace-nowrap">
                    {row.key}
                  </td>
                  <td className="py-3 text-fko-dark-grey leading-relaxed">
                    {row.desc}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Demo Shipping & Cancellation Policy */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-fko-border-grey rounded-xs p-6 space-y-4">
          <div className="space-y-1 border-b border-fko-border-grey pb-3">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-fko-charcoal" />
              <h2 className="text-xs uppercase tracking-wider font-bold text-fko-charcoal">
                {t("shippingTitle")}
              </h2>
            </div>
            <p className="text-xs text-fko-dark-grey">{t("shippingDesc")}</p>
          </div>

          <div className="divide-y divide-fko-border-grey/70">
            {shippingServices.map((service) => (
              <div
                key={service.id}
                className="py-3 flex items-center justify-between gap-4 text-xs"
              >
                <div>
                  <p className="font-semibold text-fko-charcoal">{service.name}</p>
                  <p className="text-[11px] text-fko-dark-grey">
                    {service.estimate[isId ? "id" : "en"]}
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-bold text-fko-charcoal block">
                    {formatCurrency(service.fee)}
                  </span>
                  <span className="text-[10px] text-fko-dark-grey block">
                    ≈ {formatApproximateUSD(service.fee)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Simulated Returns + Reset Demo Card (D-17) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-fko-off-white border border-fko-border-grey rounded-xs p-6 space-y-2">
            <h3 className="text-xs uppercase tracking-wider font-bold text-fko-charcoal">
              {t("returnsTitle")}
            </h3>
            <p className="text-xs text-fko-dark-grey leading-relaxed">
              {t("returnsDesc")}
            </p>
          </div>

          <div className="bg-white border-2 border-fko-charcoal/20 rounded-xs p-6 space-y-4">
            <div className="flex items-center gap-2 text-fko-charcoal">
              <RotateCcw className="w-4 h-4" />
              <h3 className="text-xs uppercase tracking-wider font-bold">
                {t("resetTitle")}
              </h3>
            </div>
            <p className="text-xs text-fko-dark-grey leading-relaxed">
              {t("resetDesc")}
            </p>
            <button
              type="button"
              onClick={() => setShowResetModal(true)}
              className="w-full py-2.5 px-4 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-black transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t("resetButton")}</span>
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-fko-border-grey pb-3">
          <HelpCircle className="w-4 h-4 text-fko-charcoal" />
          <h2 className="text-xs uppercase tracking-wider font-bold text-fko-charcoal">
            {t("faqTitle")}
          </h2>
        </div>

        <div className="divide-y divide-fko-border-grey">
          {faqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.q} className="py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left text-xs sm:text-sm font-semibold text-fko-charcoal cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-fko-dark-grey shrink-0 transition-transform ${
                      isOpen ? "rotate-180 text-fko-charcoal" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-xs text-fko-dark-grey leading-relaxed pr-6">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Reset Demo Confirmation Modal (D-17) */}
      {showResetModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-reset-dialog-title"
        >
          <div className="bg-white border border-fko-border-grey rounded-xs max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 text-amber-700">
                <div className="w-9 h-9 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3
                  id="demo-reset-dialog-title"
                  className="font-heading font-bold text-base text-fko-charcoal"
                >
                  {t("resetDialogTitle")}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="p-1 text-fko-dark-grey hover:text-fko-charcoal cursor-pointer"
                aria-label={tCommon("close")}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-fko-dark-grey leading-relaxed">
              {tDemo("resetConfirm")}
            </p>

            <div className="pt-3 border-t border-fko-border-grey flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="px-4 py-2 bg-white border border-fko-border-grey text-xs font-medium text-fko-dark-grey rounded-xs hover:bg-fko-off-white cursor-pointer"
              >
                {tCommon("cancel")}
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-4 py-2 bg-fko-charcoal text-white text-xs font-semibold rounded-xs hover:bg-black cursor-pointer"
              >
                {t("resetDialogConfirm")}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

