import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { collections } from "@/data";
import { JsonLd } from "@/components/shared/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { ChevronRight, ArrowLeft, ArrowRight } from "lucide-react";

interface AboutStoryPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: AboutStoryPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return buildPageMetadata({
    locale,
    path: "/about/story",
    title: t("storyMetaTitle"),
    description: t("storyMetaDesc"),
  });
}

export default async function AboutStoryPage({ params }: AboutStoryPageProps) {
  const { locale } = await params;
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const t = await getTranslations({ locale, namespace: "about" });
  const isId = locale === "id";

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: tCommon("home"), path: "" },
    { name: t("title"), path: "/about" },
    { name: t("storyTitle"), path: "/about/story" },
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
        <Link href="/about" className="hover:text-fko-charcoal transition-colors">
          {t("title")}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="font-semibold text-fko-charcoal">
          {t("storyTitle")}
        </span>
      </nav>

      {/* Editorial Header */}
      <header className="space-y-4 border-b border-fko-border-grey pb-8">
        <h1 className="font-heading font-bold text-3xl sm:text-5xl text-fko-charcoal tracking-tight leading-tight">
          {t("storyHeroTitle")}
        </h1>
        <p className="text-sm sm:text-base text-fko-dark-grey leading-relaxed max-w-3xl">
          {t("storyHeroSubtitle")}
        </p>
      </header>

      {/* Editorial Cover Banner */}
      <div className="relative aspect-[16/9] w-full bg-fko-charcoal border border-fko-border-grey rounded-xs overflow-hidden">
        <Image
          src="/images/collections/collection-02/02-cover.svg"
          alt={t("storyTitle")}
          fill
          sizes="(max-width: 1024px) 100vw, 960px"
          className="object-cover object-center opacity-80"
        />
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-xs text-[10px] font-semibold uppercase tracking-wider text-fko-charcoal">
          FKO • Placeholder Editorial
        </div>
      </div>

      {/* Chapter 1 */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b border-fko-border-grey pb-10">
        <div className="md:col-span-4">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-fko-dark-grey">
            {t("storyChapter1Label")}
          </span>
          <h2 className="font-heading font-bold text-xl text-fko-charcoal mt-1.5">
            {t("storyChapter1Title")}
          </h2>
        </div>
        <div className="md:col-span-8 space-y-4 text-sm text-fko-dark-grey leading-relaxed">
          <p>{t("storyChapter1Body1")}</p>
          <p>{t("storyChapter1Body2")}</p>
        </div>
      </section>

      {/* Chapter 2 */}
      <section className="space-y-6 border-b border-fko-border-grey pb-10">
        <div className="space-y-1.5">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-fko-dark-grey">
            {t("storyChapter2Label")}
          </span>
          <h2 className="font-heading font-bold text-xl text-fko-charcoal">
            {t("storyChapter2Title")}
          </h2>
          <p className="text-sm text-fko-dark-grey leading-relaxed">
            {t("storyChapter2Body")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {collections.map((col) => (
            <article
              key={col.id}
              className="bg-white border border-fko-border-grey rounded-xs p-5 space-y-2.5"
            >
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-fko-dark-grey">
                Edition {col.edition}
              </span>
              <h3 className="font-heading font-bold text-base text-fko-charcoal">
                {col.name}
              </h3>
              <p className="text-xs font-semibold text-fko-charcoal">
                {col.theme[isId ? "id" : "en"]}
              </p>
              <p className="text-xs text-fko-dark-grey leading-relaxed">
                {col.description[isId ? "id" : "en"]}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Chapter 3 */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b border-fko-border-grey pb-10">
        <div className="md:col-span-4">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-fko-dark-grey">
            {t("storyChapter3Label")}
          </span>
          <h2 className="font-heading font-bold text-xl text-fko-charcoal mt-1.5">
            {t("storyChapter3Title")}
          </h2>
        </div>
        <div className="md:col-span-8 space-y-4 text-sm text-fko-dark-grey leading-relaxed">
          <p>{t("storyChapter3Body1")}</p>
          <p className="p-4 bg-fko-off-white border border-fko-border-grey rounded-xs text-xs text-fko-charcoal leading-relaxed">
            {t("storyChapter3Body2")}
          </p>
        </div>
      </section>

      {/* Footer Nav Strip */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/about"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-fko-border-grey text-xs uppercase tracking-wider font-semibold text-fko-charcoal rounded-xs hover:border-fko-charcoal transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t("storyBackToAbout")}</span>
        </Link>
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
          <Link
            href="/lookbook?from=story"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-fko-border-grey text-xs uppercase tracking-wider font-semibold text-fko-charcoal rounded-xs hover:border-fko-charcoal transition-colors"
          >
            <span>{t("storyToLookbook")}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-black transition-colors"
          >
            <span>{t("exploreShopCta")}</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
