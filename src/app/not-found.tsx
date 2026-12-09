import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";

export default function GlobalNotFound() {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#F5F5F5] text-[#171717] flex flex-col justify-between font-sans antialiased p-6">
        {/* Top Wordmark */}
        <header className="py-6 text-center">
          <Link href="/id" className="inline-flex items-center justify-center group">
            <BrandLogo
              variant="horizontal-black"
              priority
              className="h-7 w-auto mx-auto transition-opacity group-hover:opacity-80"
              style={{ height: "28px", width: "auto" }}
            />
          </Link>
          <p className="text-[10px] tracking-[0.2em] text-[#525252] uppercase mt-1">
            Casualwear Concept
          </p>
        </header>

        {/* 404 Content Box */}
        <main className="max-w-md w-full mx-auto text-center bg-white border border-[#E5E5E5] rounded-xs p-8 shadow-xs">
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center font-bold text-lg tracking-wider text-[#171717]">
            404
          </div>
          <h1 className="text-xl font-bold text-[#171717] tracking-tight mb-2">
            Halaman Tidak Ditemukan
          </h1>
          <p className="text-xs text-[#525252] leading-relaxed mb-6">
            Halaman yang kamu cari tidak tersedia atau URL telah dipindahkan.
            <br />
            <span className="text-[#A3A3A3] text-[11px]">The requested page could not be found.</span>
          </p>

          <div className="flex flex-col gap-2">
            <Link
              href="/id"
              className="w-full inline-block bg-[#171717] text-white py-2.5 text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-[#525252] transition-colors"
            >
              Kembali ke Beranda (ID)
            </Link>
            <Link
              href="/en"
              className="w-full inline-block bg-white text-[#171717] border border-[#E5E5E5] py-2.5 text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-[#F5F5F5] transition-colors"
            >
              Back to Home (EN)
            </Link>
          </div>
        </main>

        {/* Bottom Disclaimer */}
        <footer className="py-6 text-center text-[11px] text-[#A3A3A3]">
          Portfolio Demonstration Project • FKO BRAN • 2026
        </footer>
      </body>
    </html>
  );
}
