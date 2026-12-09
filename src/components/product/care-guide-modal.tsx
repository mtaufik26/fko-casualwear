"use client";

import React, { useEffect, useRef } from "react";
import { X, Droplets, Sun, Wind, AlertCircle } from "lucide-react";
import { LText } from "@/types";

interface CareGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  materials: LText;
  careInstructions: LText;
  currentLocale: string;
}

export function CareGuideModal({
  isOpen,
  onClose,
  productName,
  materials,
  careInstructions,
  currentLocale,
}: CareGuideModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const isId = currentLocale === "id";

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="care-guide-title"
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-white border border-fko-border-grey rounded-xs p-5 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-fko-border-grey">
          <div className="flex items-center gap-2">
            <Droplets className="w-5 h-5 text-fko-charcoal" />
            <div>
              <h2 id="care-guide-title" className="font-heading text-lg font-bold text-fko-charcoal">
                {isId ? "Panduan Perawatan Bahan" : "Garment Care Guide"}
              </h2>
              <p className="text-xs text-fko-dark-grey mt-0.5">{productName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-sm text-fko-dark-grey hover:text-fko-charcoal hover:bg-fko-off-white transition-colors"
            aria-label="Tutup panduan perawatan"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Material Specs */}
        <div className="mt-4 p-3.5 bg-fko-off-white border border-fko-border-grey rounded-xs text-xs">
          <span className="text-[10px] uppercase font-bold tracking-wider text-fko-dark-grey block mb-1">
            {isId ? "Komposisi Material:" : "Material Composition:"}
          </span>
          <p className="font-medium text-fko-charcoal">
            {isId ? materials.id : materials.en}
          </p>
        </div>

        {/* Structured 4-pillar Care Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 border border-fko-border-grey rounded-xs space-y-1.5">
            <div className="flex items-center gap-2 font-semibold text-fko-charcoal">
              <Droplets className="w-4 h-4 text-blue-600" />
              <span>{isId ? "Pencucian" : "Washing"}</span>
            </div>
            <p className="text-fko-dark-grey text-[11px] leading-relaxed">
              {isId
                ? "Gunakan air dingin (maks 30°C) dengan putaran lembut. Cuci pakaian dalam kondisi dibalik."
                : "Machine wash cold (max 30°C) on a gentle cycle. Wash inside out to preserve color."}
            </p>
          </div>

          <div className="p-3.5 border border-fko-border-grey rounded-xs space-y-1.5">
            <div className="flex items-center gap-2 font-semibold text-fko-charcoal">
              <Sun className="w-4 h-4 text-amber-600" />
              <span>{isId ? "Pengeringan" : "Drying"}</span>
            </div>
            <p className="text-fko-dark-grey text-[11px] leading-relaxed">
              {isId
                ? "Jemur di tempat teduh dengan angin alami. Hindari mesin pengering bersuhu tinggi untuk mencegah susut."
                : "Line dry in shade. Avoid high-heat tumble drying to retain shape and minimize shrinkage."}
            </p>
          </div>

          <div className="p-3.5 border border-fko-border-grey rounded-xs space-y-1.5">
            <div className="flex items-center gap-2 font-semibold text-fko-charcoal">
              <Wind className="w-4 h-4 text-stone-600" />
              <span>{isId ? "Penyetrikaan" : "Ironing"}</span>
            </div>
            <p className="text-fko-dark-grey text-[11px] leading-relaxed">
              {isId
                ? "Gunakan suhu sedang bila diperlukan. Disarankan menyetrika saat pakaian masih sedikit lembap."
                : "Medium heat iron if necessary. Iron on reverse side for textured weaves."}
            </p>
          </div>

          <div className="p-3.5 border border-fko-border-grey rounded-xs space-y-1.5">
            <div className="flex items-center gap-2 font-semibold text-fko-charcoal">
              <AlertCircle className="w-4 h-4 text-red-500" />
              <span>{isId ? "Hal Dihindari" : "Avoidances"}</span>
            </div>
            <p className="text-fko-dark-grey text-[11px] leading-relaxed">
              {isId
                ? "Jangan gunakan pemutih klorin. Jangan peras secara kasar untuk menjaga integritas serat benang."
                : "Do not bleach. Avoid wringing violently to maintain yarn structural integrity."}
            </p>
          </div>
        </div>

        {/* Original Product Specific Care Instructions */}
        <div className="mt-5 text-xs text-fko-dark-grey border-t border-fko-border-grey/60 pt-4">
          <span className="font-semibold text-fko-charcoal block mb-1">
            {isId ? "Instruksi Khusus Produk:" : "Specific Garment Note:"}
          </span>
          <p className="text-[11px] italic">
            &ldquo;{isId ? careInstructions.id : careInstructions.en}&rdquo;
          </p>
        </div>

        {/* Footer Action */}
        <div className="mt-6 pt-4 border-t border-fko-border-grey flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-fko-charcoal text-white text-xs font-semibold uppercase tracking-wider rounded-xs hover:bg-fko-dark-grey transition-colors"
          >
            {isId ? "Tutup" : "Close"}
          </button>
        </div>
      </div>
    </div>
  );
}

