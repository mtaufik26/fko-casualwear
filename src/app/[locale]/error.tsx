"use client";

import React, { useEffect } from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { AlertTriangle, RotateCcw, ArrowLeft, ShieldCheck } from "lucide-react";
// TEMP DISABLED DEMO: import { Info } from "lucide-react";

interface LocaleErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function LocaleError({ error, reset }: LocaleErrorProps) {
  const t = useTranslations("errorPage");

  useEffect(() => {
    console.error("[FKO Error Boundary]", error);
  }, [error]);

  return (
    <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:pt-12 sm:pb-20 flex items-center justify-center">
      <div className="w-full bg-white border border-fko-border-grey rounded-xs p-8 sm:p-12 text-center space-y-6 shadow-xs">
        <div className="w-14 h-14 mx-auto rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
          <AlertTriangle className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-fko-dark-grey block">
            {t("badge")}
          </span>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal tracking-tight">
            {t("title")}
          </h1>
          <p className="text-xs sm:text-sm text-fko-dark-grey max-w-lg mx-auto leading-relaxed">
            {t("desc")}
          </p>
        </div>

        <div className="p-3.5 bg-fko-off-white border border-fko-border-grey rounded-xs inline-flex items-center gap-2 text-xs text-fko-charcoal">
          <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{t("dataSafeNote")}</span>
        </div>

        {error?.digest && (
          <p className="text-[11px] font-mono text-fko-dark-grey">
            {t("detailsLabel")}: {error.digest}
          </p>
        )}

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-black transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t("retryBtn")}</span>
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-fko-charcoal border border-fko-border-grey text-xs uppercase tracking-wider font-semibold rounded-xs hover:border-fko-charcoal transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t("homeBtn")}</span>
          </Link>

          {/* TEMP DISABLED DEMO:
          <Link
            href="/demo-info"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-white text-fko-dark-grey border border-fko-border-grey text-xs uppercase tracking-wider font-semibold rounded-xs hover:text-fko-charcoal transition-colors"
          >
            <Info className="w-4 h-4" />
            <span>{t("demoInfoBtn")}</span>
          </Link>
          */}
        </div>
      </div>
    </main>
  );
}

