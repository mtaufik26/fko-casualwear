import React from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { RegisterClient } from "./register-client";

interface RegisterPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: RegisterPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "account" });

  return {
    title: t("registerMetaTitle"),
    description: t("registerMetaDesc"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function RegisterPage() {
  return <RegisterClient />;
}
