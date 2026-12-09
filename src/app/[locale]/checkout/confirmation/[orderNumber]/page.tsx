import React, { Suspense } from "react";
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { ConfirmationClient } from "./confirmation-client";
import { getTranslations } from "next-intl/server";

interface ConfirmationPageProps {
  params: Promise<{
    locale: string;
    orderNumber: string;
  }>;
}

export const dynamicParams = true;

export function generateStaticParams() {
  const params: { locale: string; orderNumber: string }[] = [];
  for (const locale of routing.locales) {
    params.push({ locale, orderNumber: "demo" });
  }
  return params;
}

export async function generateMetadata({
  params,
}: ConfirmationPageProps): Promise<Metadata> {
  const { locale, orderNumber } = await params;
  const t = await getTranslations({ locale, namespace: "confirmation" });

  return {
    title: t("metaTitle", { orderNumber }),
    description: t("metaDesc"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function ConfirmationPage({
  params,
}: ConfirmationPageProps) {
  const { locale, orderNumber } = await params;
  return (
    <Suspense fallback={null}>
      <ConfirmationClient orderNumber={orderNumber} locale={locale} />
    </Suspense>
  );
}
