"use client";

import React, { useState } from "react";
import { FeatureStatus, FeatureState } from "@/components/shared/feature-status";
import { ContextualBreadcrumb } from "@/components/shared/breadcrumb";
import { buildSystemStatusTrail } from "@/lib/navigation";
import { Clock, Hammer, Wrench } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";

export default function SystemStatusPage() {
  const [activeTab, setActiveTab] = useState<FeatureState>("coming-soon");
  const tCommon = useTranslations("common");
  const tDemoInfo = useTranslations("demoInfo");
  const t = useTranslations("systemStatus");
  const locale = useLocale();

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6">
      {/* Breadcrumb Navigation */}
      <ContextualBreadcrumb
        buildItems={(sp) =>
          buildSystemStatusTrail(sp?.get("from"), {
            home: tCommon("home"),
            contact: tCommon("contact"),
            demoInfo: tDemoInfo("title"),
            systemStatus: t("title"),
          })
        }
      />

      {/* Overview Header */}
      <div className="max-w-3xl mx-auto text-center mb-8">
        <p className="text-xs uppercase tracking-widest text-fko-dark-grey font-semibold mb-2">
          {t("previewEyebrow")}
        </p>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-fko-charcoal tracking-tight mb-3">
          {t("previewTitle")}
        </h1>
        <p className="text-sm text-fko-dark-grey max-w-xl mx-auto">
          {t("previewDesc")}
        </p>

        {/* Tab Controls */}
        <div className="inline-flex items-center gap-1 p-1 bg-white border border-fko-border-grey rounded-xs mt-6 shadow-xs">
          <button
            type="button"
            onClick={() => setActiveTab("coming-soon")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xs transition-colors ${
              activeTab === "coming-soon"
                ? "bg-fko-charcoal text-white"
                : "text-fko-dark-grey hover:text-fko-charcoal hover:bg-fko-off-white"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            {t("tabComingSoon")}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("in-development")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xs transition-colors ${
              activeTab === "in-development"
                ? "bg-fko-charcoal text-white"
                : "text-fko-dark-grey hover:text-fko-charcoal hover:bg-fko-off-white"
            }`}
          >
            <Hammer className="w-3.5 h-3.5" />
            {t("tabInDevelopment")}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("under-maintenance")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xs transition-colors ${
              activeTab === "under-maintenance"
                ? "bg-fko-charcoal text-white"
                : "text-fko-dark-grey hover:text-fko-charcoal hover:bg-fko-off-white"
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            {t("tabUnderMaintenance")}
          </button>
        </div>
      </div>

      {/* Render Component based on selected tab */}
      {activeTab === "coming-soon" && (
        <FeatureStatus
          status="coming-soon"
          featureName={t("demoComingSoonTitle")}
          phaseTag={locale === "id" ? "Roadmap: Fase 8" : "Roadmap: Phase 8"}
          customDescription={t("demoComingSoonDesc")}
        />
      )}

      {activeTab === "in-development" && (
        <FeatureStatus
          status="in-development"
          featureName={t("demoInDevTitle")}
          phaseTag={locale === "id" ? "Roadmap: Fase 8" : "Roadmap: Phase 8"}
          customDescription={t("demoInDevDesc")}
        />
      )}

      {activeTab === "under-maintenance" && (
        <FeatureStatus
          status="under-maintenance"
          featureName={t("demoMaintTitle")}
          phaseTag={t("demoMaintTag")}
          customDescription={t("demoMaintDesc")}
        />
      )}
    </main>
  );
}
