import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { getMessages, setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { Toaster } from "sonner";
import { routing } from "@/i18n/routing";
import { AppProviders } from "@/contexts";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { JsonLd } from "@/components/shared/json-ld";
import { buildWebSiteJsonLd, getSiteUrl, isIndexingAllowed } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    template: "%s | FKO Casualwear",
    default: "FKO — Effortless Casual Refinement",
  },
  description:
    "Fictional modern menswear brand portfolio demonstration. High-end minimalist casualwear.",
  robots: isIndexingAllowed()
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "id" | "en")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-fko-off-white text-fko-charcoal font-sans antialiased flex flex-col selection:bg-fko-charcoal selection:text-white">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <JsonLd data={buildWebSiteJsonLd(locale)} />

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-fko-charcoal focus:text-white focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:rounded-xs focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
          >
            {locale === "id" ? "Lewati ke konten utama" : "Skip to main content"}
          </a>

          {/* TEMP DISABLED DEMO: Global Demo Portfolio Disclosure Banner
          <div className="bg-fko-charcoal text-white text-[11px] uppercase tracking-wider py-1.5 px-4 text-center font-medium">
            <span>Portfolio Demo Project • Fictional Casualwear Concept • No Real Orders</span>
          </div>
          */}

          <AppProviders>
            <Header currentLocale={locale} />
            <div id="main-content" tabIndex={-1} className="flex-1 flex flex-col w-full focus:outline-none">
              {children}
            </div>
            <Footer />
          </AppProviders>

          <Toaster
            position="bottom-center"
            toastOptions={{
              style: {
                background: "#171717",
                color: "#FFFFFF",
                border: "1px solid #525252",
                borderRadius: "2px",
              },
            }}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

