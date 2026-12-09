import type { Metadata } from "next";
import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/shared/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import {
  ChevronRight,
  Package,
  ShoppingBag,
  ArrowRight,
  ShieldAlert,
  Code2,
} from "lucide-react";
// TEMP DISABLED DEMO: import { Info } from "lucide-react";

interface ContactPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });

  return buildPageMetadata({
    locale,
    path: "/contact",
    title: t("metaTitle"),
    description: t("metaDesc"),
  });
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const t = await getTranslations({ locale, namespace: "contact" });

  const directoryCards = [
    /* TEMP DISABLED DEMO:
    {
      icon: Info,
      title: t("card1Title"),
      desc: t("card1Desc"),
      cta: t("card1Cta"),
      href: "/demo-info?from=contact",
    },
    */
    {
      icon: Package,
      title: t("card2Title"),
      desc: t("card2Desc"),
      cta: t("card2Cta"),
      href: "/orders?from=contact",
    },
    {
      icon: ShoppingBag,
      title: t("card3Title"),
      desc: t("card3Desc"),
      cta: t("card3Cta"),
      href: "/shop",
    },
  ];

  const stackPoints = [
    t("stackPoint1"),
    t("stackPoint2"),
    t("stackPoint3"),
    t("stackPoint4"),
  ];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tCommon("home"), path: "" },
    { name: t("title"), path: "/contact" },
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

      {/* Page Header */}
      <header className="space-y-3 border-b border-fko-border-grey pb-6">
        <h1 className="font-heading font-bold text-3xl sm:text-4xl text-fko-charcoal tracking-tight">
          {t("heroTitle")}
        </h1>
        <p className="text-sm text-fko-dark-grey max-w-2xl leading-relaxed">
          {t("heroSubtitle")}
        </p>
      </header>

      {/* Mandatory Disclosure Notice (D-33: No fake forms or fake contact details) */}
      <section className="bg-white border border-fko-charcoal/25 rounded-xs p-6 flex items-start gap-4">
        <div className="w-10 h-10 rounded-xs bg-fko-off-white border border-fko-border-grey flex items-center justify-center shrink-0 text-fko-charcoal">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div className="space-y-1.5">
          <h2 className="font-heading font-bold text-base text-fko-charcoal">
            {t("noticeTitle")}
          </h2>
          <p className="text-xs sm:text-sm text-fko-dark-grey leading-relaxed">
            {t("noticeDesc")}
          </p>
        </div>
      </section>

      {/* Self-Service Pathways */}
      <section className="space-y-5">
        <h2 className="font-heading font-bold text-xl text-fko-charcoal">
          {t("guideTitle")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {directoryCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.href}
                className="bg-white border border-fko-border-grey rounded-xs p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="w-9 h-9 rounded-xs bg-fko-off-white border border-fko-border-grey flex items-center justify-center text-fko-charcoal">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-fko-charcoal">
                    {card.title}
                  </h3>
                  <p className="text-xs text-fko-dark-grey leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <Link
                  href={card.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-fko-charcoal hover:underline"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Portfolio Technical Scope */}
      <section className="bg-fko-off-white border border-fko-border-grey rounded-xs p-6 space-y-4">
        <div className="flex items-center gap-2 text-fko-charcoal">
          <Code2 className="w-4 h-4" />
          <h2 className="text-xs uppercase tracking-wider font-bold">
            {t("stackTitle")}
          </h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-fko-dark-grey">
          {stackPoints.map((pt) => (
            <li
              key={pt}
              className="bg-white border border-fko-border-grey rounded-xs px-3.5 py-2.5"
            >
              • {pt}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
