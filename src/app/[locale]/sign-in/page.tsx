import React from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { SignInClient } from "./sign-in-client";

interface SignInPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: SignInPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "account" });

  return {
    title: t("signInMetaTitle"),
    description: t("signInMetaDesc"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function SignInPage() {
  return <SignInClient />;
}
