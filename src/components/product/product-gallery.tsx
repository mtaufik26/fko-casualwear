"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ProductImage } from "@/types";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
  selectedColorId?: string;
  currentLocale: string;
}

export function ProductGallery({
  images,
  productName,
  selectedColorId,
  currentLocale,
}: ProductGalleryProps) {
  const isId = currentLocale === "id";
  const [liveColorId, setLiveColorId] = useState<string | undefined>(selectedColorId);

  useEffect(() => {
    setLiveColorId(selectedColorId);
  }, [selectedColorId]);

  useEffect(() => {
    const onColorEvent = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) setLiveColorId(detail);
    };
    window.addEventListener("fko:pdp-color", onColorEvent);
    return () => window.removeEventListener("fko:pdp-color", onColorEvent);
  }, []);

  // Filter or prioritize images for the selected color if available
  const displayedImages = React.useMemo(() => {
    if (!images || images.length === 0) {
      return [
        {
          src: "/images/fallback/product-fallback.svg",
          colorId: null,
          alt: { id: productName, en: productName },
          kind: "studio" as const,
          isPlaceholder: true,
        },
      ];
    }

    if (liveColorId) {
      const colorMatches = images.filter((img) => img.colorId === liveColorId);
      if (colorMatches.length > 0) return colorMatches;
    }

    return images;
  }, [images, liveColorId, productName]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Reset index when color changes
  useEffect(() => {
    setActiveIndex(0);
  }, [liveColorId]);

  const currentImage = displayedImages[activeIndex] || displayedImages[0];

  const handlePrev = React.useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : displayedImages.length - 1));
  }, [displayedImages.length]);

  const handleNext = React.useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev < displayedImages.length - 1 ? prev + 1 : 0));
  }, [displayedImages.length]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      if (e.key === "Escape") setIsLightboxOpen(false);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, handlePrev, handleNext]);

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Main Image Stage (Aspect Ratio 4:5, ASSET-PLAN.md) */}
      <div className="relative w-full aspect-[4/5] bg-fko-off-white border border-fko-border-grey rounded-xs overflow-hidden group">
        <Image
          src={currentImage.src}
          alt={isId ? currentImage.alt.id : currentImage.alt.en}
          fill
          priority
          unoptimized={currentImage.src.endsWith(".svg")}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center transition-transform duration-300 group-hover:scale-102"
        />

        {/* Zoom / Lightbox Trigger Button */}
        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white text-fko-charcoal rounded-full shadow-xs transition-transform active:scale-90"
          aria-label={isId ? "Buka tampilan penuh gambar" : "Open full view lightbox"}
          title={isId ? "Tampilan Penuh" : "Full View"}
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {/* Navigation Arrows (if > 1 image) */}
        {displayedImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-fko-charcoal shadow-sm transition-opacity opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
              aria-label="Gambar sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-fko-charcoal shadow-sm transition-opacity opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
              aria-label="Gambar berikutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* View Indicator Tag */}
        <div className="absolute bottom-3 left-3 px-2 py-1 bg-white/90 backdrop-blur-xs text-[10px] font-semibold text-fko-charcoal uppercase tracking-wider rounded-xs">
          {currentImage.kind === "studio"
            ? isId ? "Foto Studio" : "Studio View"
            : isId ? "Detail Tekstur" : "Fabric Detail"}
        </div>
      </div>

      {/* Thumbnails Row */}
      {displayedImages.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {displayedImages.map((img, idx) => (
            <button
              key={`${img.src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative w-20 aspect-[4/5] shrink-0 bg-fko-off-white rounded-xs overflow-hidden border transition-all ${
                activeIndex === idx
                  ? "border-fko-charcoal ring-1 ring-fko-charcoal"
                  : "border-fko-border-grey hover:border-fko-cool-grey opacity-70 hover:opacity-100"
              }`}
              aria-label={`Pilih gambar sudut ${idx + 1}`}
            >
              <Image
                src={img.src}
                alt={isId ? img.alt.id : img.alt.en}
                fill
                sizes="80px"
                className="object-cover object-center"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal (Accessible Fullscreen Modal) */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setIsLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Tampilan Penuh Gambar"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Tutup tampilan penuh"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Lightbox Main Image */}
          <div
            className="relative w-full max-w-3xl aspect-[4/5] max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={currentImage.src}
              alt={isId ? currentImage.alt.id : currentImage.alt.en}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>

          {/* Lightbox Arrows */}
          {displayedImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Gambar sebelumnya"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Gambar berikutnya"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Lightbox Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-xs font-medium">
            {activeIndex + 1} / {displayedImages.length}
          </div>
        </div>
      )}
    </div>
  );
}
