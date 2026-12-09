import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LookbookClient } from "./lookbook-client";
import { buildPageMetadata } from "@/lib/seo";

interface LookbookPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: LookbookPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "lookbook" });

  return buildPageMetadata({
    locale,
    path: "/lookbook",
    title: t("metaTitle"),
    description: t("metaDesc"),
  });
}

export default async function LookbookPage() {
  return <LookbookClient />;
}
