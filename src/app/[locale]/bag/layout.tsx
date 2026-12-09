import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "bag" });

  return buildPageMetadata({
    locale,
    path: "/bag",
    title: t("title"),
    description: t("emptyDesc"),
    noIndex: true,
  });
}

export default function BagLayout({ children }: { children: React.ReactNode }) {
  return children;
}

