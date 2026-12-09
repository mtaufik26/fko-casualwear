import React from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AddressesClient } from "./addresses-client";

interface AddressesPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: AddressesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "account" });

  return {
    title: t("addressesMetaTitle"),
    description: t("addressesMetaDesc"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function AddressesPage() {
  return <AddressesClient />;
}
