import type { Metadata } from "next";

const DEFAULT_SITE_URL = "http://localhost:3000";

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.NEXT_PUBLIC_VERCEL_URL ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL.trim()}` : "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL.trim()}` : "");

  if (!raw) {
    return process.env.NODE_ENV === "production"
      ? "https://fkobran.com"
      : DEFAULT_SITE_URL;
  }
  return raw.replace(/\/+$/, "");
}

export function isIndexingAllowed(): boolean {
  return process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
}

export function buildLocalePath(locale: string, path = ""): string {
  const cleanLocale = locale === "en" ? "en" : "id";
  const normalized = path.trim();
  if (!normalized || normalized === "/") {
    return `/${cleanLocale}`;
  }
  return `/${cleanLocale}${normalized.startsWith("/") ? normalized : `/${normalized}`}`;
}

export interface PageMetadataInput {
  locale: string;
  path?: string;
  title: Metadata["title"];
  description: string;
  noIndex?: boolean;
  followOnNoIndex?: boolean;
  image?: string;
}

export function buildPageMetadata({
  locale,
  path = "",
  title,
  description,
  noIndex = false,
  followOnNoIndex = false,
  image = "/images/campaign/hero-01.svg",
}: PageMetadataInput): Metadata {
  const canonicalPath = buildLocalePath(locale, path);
  const idPath = buildLocalePath("id", path);
  const enPath = buildLocalePath("en", path);
  const shouldIndex = isIndexingAllowed() && !noIndex;
  const resolvedTitle =
    typeof title === "string"
      ? title
      : title && typeof title === "object" && "absolute" in title && title.absolute
        ? title.absolute
        : "FKO Casualwear";

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        id: idPath,
        en: enPath,
        "x-default": idPath,
      },
    },
    robots: shouldIndex
      ? { index: true, follow: true }
      : { index: false, follow: followOnNoIndex },
    openGraph: {
      title: `${resolvedTitle} | FKO Casualwear`,
      description,
      url: canonicalPath,
      siteName: "FKO Casualwear",
      locale: locale === "id" ? "id_ID" : "en_US",
      type: "website",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: `${resolvedTitle} | FKO Casualwear`,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export function buildWebSiteJsonLd(locale: string) {
  const siteUrl = getSiteUrl();
  const homeUrl = `${siteUrl}${buildLocalePath(locale)}`;

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "FKO Casualwear",
    url: homeUrl,
    inLanguage: locale === "id" ? "id-ID" : "en-US",
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}${buildLocalePath(locale, "/search")}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export interface BreadcrumbJsonLdItem {
  name: string;
  path?: string;
}

export function buildBreadcrumbJsonLd(locale: string, items: BreadcrumbJsonLdItem[]) {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(item.path !== undefined
        ? { item: `${siteUrl}${buildLocalePath(locale, item.path)}` }
        : {}),
    })),
  };
}

