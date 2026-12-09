import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isId = locale === "id";

  return buildPageMetadata({
    locale,
    path: "/system-status",
    title: isId ? "Status Sistem" : "System Status",
    description: isId
      ? "Ringkasan status kesiapan fitur dan batasan demo pada website FKO."
      : "Overview of feature readiness and demo simulation boundaries on the FKO website.",
    noIndex: true,
  });
}

export default function SystemStatusLayout({ children }: { children: React.ReactNode }) {
  return children;
}

