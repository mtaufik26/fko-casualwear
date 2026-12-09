import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { collections } from "@/data/collections";
import { products } from "@/data/products";
import { routing } from "@/i18n/routing";
import { buildLocalePath, getSiteUrl } from "@/lib/seo";

const STATIC_PUBLIC_PATHS = [
  "",
  "/shop",
  "/collections",
  "/lookbook",
  "/about",
  "/about/story",
  "/contact",
  // TEMP DISABLED DEMO: "/demo-info",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const publicPaths = [
    ...STATIC_PUBLIC_PATHS,
    ...categories.map((category) => `/shop/${category.slug}`),
    ...collections.map((collection) => `/collections/${collection.slug}`),
    ...products.map((product) => `/products/${product.slug}`),
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const path of publicPaths) {
    const languages = Object.fromEntries(
      routing.locales.map((loc) => [loc, `${siteUrl}${buildLocalePath(loc, path)}`])
    );

    for (const locale of routing.locales) {
      entries.push({
        url: `${siteUrl}${buildLocalePath(locale, path)}`,
        alternates: {
          languages,
        },
        changeFrequency: path === "" || path === "/shop" ? "weekly" : "monthly",
        priority: path === "" ? 1 : path === "/shop" ? 0.9 : path.startsWith("/products/") ? 0.8 : 0.7,
      });
    }
  }

  return entries;
}

