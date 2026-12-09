"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";
import "./globals.css";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("[FKO Global Error]", error);
  }, [error]);

  return (
    <html lang="id">
      <body className="min-h-screen bg-[#F5F5F5] text-[#171717] flex flex-col justify-between font-sans antialiased p-6">
        <header className="py-6 text-center">
          <Link
            href="/id"
            className="inline-flex items-center justify-center group"
          >
            <BrandLogo
              variant="horizontal-black"
              priority
              className="h-7 w-auto mx-auto transition-opacity group-hover:opacity-80"
              style={{ height: "28px", width: "auto" }}
            />
          </Link>
          <p className="text-[10px] tracking-[0.2em] text-[#525252] uppercase mt-1">
            Fictional Casualwear Concept
          </p>
        </header>

        <main className="max-w-md w-full mx-auto text-center bg-white border border-[#E5E5E5] rounded-xs p-8 space-y-5 shadow-xs">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center font-bold text-sm text-[#171717]">
            !
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-bold text-[#171717] tracking-tight">
              Pemulihan Sistem • System Recovery
            </h1>
            <p className="text-xs text-[#525252] leading-relaxed">
              Terjadi kesalahan tak terduga saat memuat aplikasi. Data demo lokal di browser Anda tetap aman.
              <br />
              <span className="text-[#737373] text-[11px] block mt-1">
                An unexpected application error occurred. Your local browser demo data remains safe.
              </span>
            </p>
          </div>

          {error?.digest && (
            <p className="text-[11px] font-mono text-[#737373]">
              Ref: {error.digest}
            </p>
          )}

          <div className="flex flex-col gap-2 pt-2">
            <button
              type="button"
              onClick={() => reset()}
              className="w-full bg-[#171717] text-white py-2.5 text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-black transition-colors cursor-pointer"
            >
              Coba Lagi / Try Again
            </button>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/id"
                className="bg-white text-[#171717] border border-[#E5E5E5] py-2.5 text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-[#F5F5F5] transition-colors text-center"
              >
                Beranda (ID)
              </Link>
              <Link
                href="/en"
                className="bg-white text-[#171717] border border-[#E5E5E5] py-2.5 text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-[#F5F5F5] transition-colors text-center"
              >
                Home (EN)
              </Link>
            </div>
          </div>
        </main>

        <footer className="py-6 text-center text-[11px] text-[#737373]">
          Portfolio Demonstration Project • FKO • No Real Orders
        </footer>
      </body>
    </html>
  );
}

