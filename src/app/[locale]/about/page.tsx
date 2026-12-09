import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { collections } from "@/data";
import { JsonLd } from "@/components/shared/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import {
  ChevronRight,
  ArrowRight,
  Layers,
  Palette,
  Ruler,
} from "lucide-react";

interface AboutPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return buildPageMetadata({
    locale,
    path: "/about",
    title: t("metaTitle"),
    description: t("metaDesc"),
  });
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const t = await getTranslations({ locale, namespace: "about" });
  const isId = locale === "id";

  const pillars = [
    {
      icon: Ruler,
      title: t("pillar1Title"),
      desc: t("pillar1Desc"),
    },
    {
      icon: Layers,
      title: t("pillar2Title"),
      desc: t("pillar2Desc"),
    },
    {
      icon: Palette,
      title: t("pillar3Title"),
      desc: t("pillar3Desc"),
    },
  ];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tCommon("home"), path: "" },
    { name: t("title"), path: "/about" },
  ]);

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-6 sm:space-y-5 sm:space-y-6">
      <JsonLd data={breadcrumbJsonLd} />
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-fko-dark-grey overflow-x-auto whitespace-nowrap"
      >
        <Link href="/" className="hover:text-fko-charcoal transition-colors">
          {tCommon("home")}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="font-semibold text-fko-charcoal">{t("title")}</span>
      </nav>

      {/* Hero Editorial Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-fko-border-grey pb-12">
        <div className="lg:col-span-7 space-y-5">
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-fko-charcoal tracking-tight leading-tight">
            {t("heroTitle")}
          </h1>
          <p className="text-sm sm:text-base text-fko-dark-grey leading-relaxed max-w-2xl">
            {t("heroSubtitle")}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href="/about/story"
              className="px-6 py-3 bg-fko-charcoal text-white text-xs uppercase tracking-widest font-semibold rounded-xs hover:bg-black transition-colors inline-flex items-center gap-2"
            >
              <span>{t("readStoryCta")}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/shop"
              className="px-6 py-3 bg-white border border-fko-border-grey text-fko-charcoal text-xs uppercase tracking-widest font-semibold rounded-xs hover:border-fko-charcoal transition-colors inline-flex items-center gap-2"
            >
              <span>{t("exploreShopCta")}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full bg-fko-charcoal border border-fko-border-grey rounded-xs overflow-hidden">
            <Image
              src="/images/campaign/hero-01.svg"
              alt={t("title")}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center opacity-80"
            />
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-xs text-[10px] font-semibold uppercase tracking-wider text-fko-charcoal">
              FKO • Placeholder Concept
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-fko-dark-grey block">
            FKO • Philosophy
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal tracking-tight">
            {t("pillarsHeading")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-xs bg-fko-off-white border border-fko-border-grey flex items-center justify-center text-fko-charcoal">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-base text-fko-charcoal">
                  {pillar.title}
                </h3>
                <p className="text-xs text-fko-dark-grey leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Editions Preview */}
      <section className="bg-white border border-fko-border-grey rounded-xs p-6 sm:p-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-fko-border-grey pb-5">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-fko-dark-grey block">
              Collection 01 — 03
            </span>
            <h2 className="font-heading font-bold text-2xl text-fko-charcoal">
              {t("editionsHeading")}
            </h2>
            <p className="text-xs text-fko-dark-grey leading-relaxed">
              {t("editionsDesc")}
            </p>
          </div>
          <Link
            href="/collections"
            className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-fko-charcoal hover:underline"
          >
            <span>{t("exploreEditions")}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {collections.map((col) => (
            <Link
              key={col.id}
              href={`/collections/${col.slug}`}
              className="group border border-fko-border-grey rounded-xs p-4 bg-fko-off-white/60 hover:border-fko-charcoal transition-colors space-y-2"
            >
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-fko-dark-grey">
                Edition {col.edition}
              </span>
              <h3 className="font-heading font-bold text-base text-fko-charcoal group-hover:underline">
                {col.name}
              </h3>
              <p className="text-xs font-medium text-fko-dark-grey">
                {col.theme[isId ? "id" : "en"]}
              </p>
            </Link>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-fko-border-grey">
          <p className="text-xs text-fko-dark-grey">
            {t("storyDesc")}
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="/lookbook?from=about"
              className="px-4 py-2 bg-white border border-fko-border-grey text-xs font-semibold text-fko-charcoal rounded-xs hover:border-fko-charcoal transition-colors"
            >
              {tCommon("collections")} & Lookbook
            </Link>
            <Link
              href="/demo-info?from=about"
              className="px-4 py-2 bg-fko-charcoal text-white text-xs font-semibold rounded-xs hover:bg-black transition-colors"
            >
              {t("demoInfoCta")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
