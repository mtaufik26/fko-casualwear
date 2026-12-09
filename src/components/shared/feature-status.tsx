"use client";

import React from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { Clock, Hammer, Wrench, ArrowLeft, ShoppingBag, Layers, ShieldCheck } from "lucide-react";

export type FeatureState = "coming-soon" | "in-development" | "under-maintenance";

interface FeatureStatusProps {
  status: FeatureState;
  featureName: string;
  phaseTag?: string;
  customDescription?: string;
  backHref?: string;
}

export function FeatureStatus({
  status,
  featureName,
  phaseTag,
  customDescription,
  backHref = "/shop",
}: FeatureStatusProps) {
  const t = useTranslations("featureStatus");

  const config = {
    "coming-soon": {
      badge: t("comingSoon.badge"),
      badgeColor: "bg-fko-charcoal text-white",
      icon: Clock,
      heading: t("comingSoon.heading"),
      defaultDesc: t("comingSoon.defaultDesc"),
      accentBg: "bg-fko-charcoal/5 border-fko-charcoal/20",
      indicatorColor: "bg-fko-charcoal",
      statusLabel: "Roadmap Planned",
    },
    "in-development": {
      badge: t("inDevelopment.badge"),
      badgeColor: "bg-[#171717] text-white",
      icon: Hammer,
      heading: t("inDevelopment.heading"),
      defaultDesc: t("inDevelopment.defaultDesc"),
      accentBg: "bg-amber-500/10 border-amber-600/30",
      indicatorColor: "bg-amber-600 animate-pulse",
      statusLabel: "Active Development",
    },
    "under-maintenance": {
      badge: t("underMaintenance.badge"),
      badgeColor: "bg-fko-dark-grey text-white",
      icon: Wrench,
      heading: t("underMaintenance.heading"),
      defaultDesc: t("underMaintenance.defaultDesc"),
      accentBg: "bg-blue-500/10 border-blue-600/30",
      indicatorColor: "bg-blue-600",
      statusLabel: "Scheduled Maintenance",
    },
  }[status];

  const IconComponent = config.icon;

  return (
    <div className="w-full max-w-2xl mx-auto py-4">
      <div className="bg-white border border-fko-border-grey rounded-xs p-6 sm:p-10 text-center shadow-xs">
        {/* Top Status Badge */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase ${config.badgeColor}`}
          >
            <span className={`w-2 h-2 rounded-full ${config.indicatorColor}`} />
            {config.badge}
          </span>
          {phaseTag && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-fko-off-white text-fko-dark-grey border border-fko-border-grey">
              <Layers className="w-3 h-3" />
              {phaseTag}
            </span>
          )}
        </div>

        {/* Central Icon Illustration */}
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-fko-off-white border border-fko-border-grey flex items-center justify-center text-fko-charcoal">
          <IconComponent className="w-7 h-7" />
        </div>

        {/* Feature Name & Title */}
        <p className="text-xs uppercase tracking-widest text-fko-dark-grey font-semibold mb-1">
          {featureName}
        </p>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-fko-charcoal tracking-tight mb-4">
          {config.heading}
        </h1>

        {/* Description */}
        <p className="text-sm text-fko-dark-grey max-w-lg mx-auto leading-relaxed mb-8">
          {customDescription || config.defaultDesc}
        </p>

        {/* Context Card: Transparency & Data Safety */}
        <div className={`p-4 rounded-xs border text-left mb-8 ${config.accentBg}`}>
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-fko-charcoal shrink-0 mt-0.5" />
            <div className="text-xs text-fko-dark-grey space-y-1">
              <p className="font-semibold text-fko-charcoal">
                {t("transparencyTitle")}
              </p>
              <p>
                {t("transparencyDesc")}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href={backHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-fko-dark-grey transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            {config.badge ? t("comingSoon.ctaCatalog") : "Catalog"}
          </Link>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-fko-charcoal border border-fko-border-grey text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-fko-off-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("comingSoon.ctaHome")}
          </Link>
        </div>
      </div>
    </div>
  );
}
