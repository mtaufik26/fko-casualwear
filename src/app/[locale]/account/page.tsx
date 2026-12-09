import React from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AccountClient } from "./account-client";

interface AccountPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: AccountPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "account" });

  return {
    title: t("metaTitle"),
    description: t("metaDesc"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function AccountPage() {
  return <AccountClient />;
}
