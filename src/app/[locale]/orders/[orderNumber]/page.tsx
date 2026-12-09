import React, { Suspense } from "react";
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { OrderDetailClient } from "./order-detail-client";

interface OrderDetailPageProps {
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
}: OrderDetailPageProps): Promise<Metadata> {
  const { locale, orderNumber } = await params;
  const t = await getTranslations({ locale, namespace: "orders" });

  return {
    title: t("detailMetaTitle", { orderNumber }),
    description: t("detailMetaDesc", { orderNumber }),
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { locale, orderNumber } = await params;
  return (
    <Suspense fallback={null}>
      <OrderDetailClient orderNumber={orderNumber} locale={locale} />
    </Suspense>
  );
}

