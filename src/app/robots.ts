import type { MetadataRoute } from "next";
import { getSiteUrl, isIndexingAllowed } from "@/lib/seo";

const LOCAL_DATA_PREFIXES = [
  "/id/bag",
  "/en/bag",
  "/id/wishlist",
  "/en/wishlist",
  "/id/checkout",
  "/en/checkout",
  "/id/orders",
  "/en/orders",
  "/id/account",
  "/en/account",
  "/id/sign-in",
  "/en/sign-in",
  "/id/register",
  "/en/register",
  "/id/search",
  "/en/search",
  "/id/system-status",
  "/en/system-status",
];

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  if (!isIndexingAllowed()) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
      sitemap: `${siteUrl}/sitemap.xml`,
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: LOCAL_DATA_PREFIXES,
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

