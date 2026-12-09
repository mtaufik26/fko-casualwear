import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
// TEMP DISABLED DEMO: import { DemoInfoClient } from "./demo-info-client";
import { buildPageMetadata } from "@/lib/seo";

interface DemoInfoPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: DemoInfoPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "demoInfo" });

  return buildPageMetadata({
    locale,
    path: "/demo-info",
    title: t("metaTitle"),
    description: t("metaDesc"),
  });
}

export default async function DemoInfoPage() {
  // TEMP DISABLED DEMO: return <DemoInfoClient />;
  notFound();
}
