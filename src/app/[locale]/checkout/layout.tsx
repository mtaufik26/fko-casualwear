import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "checkout" });
  const isId = locale === "id";

  return buildPageMetadata({
    locale,
    path: "/checkout",
    title: t("title"),
    description: isId
      ? "Simulasi checkout demo FKO tanpa transaksi pembayaran nyata."
      : "FKO simulated demo checkout with no real charges.",
    noIndex: true,
  });
}

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
