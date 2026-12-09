import type { CSSProperties } from "react";
import Image from "next/image";

export const BRAND_LOGO_VARIANTS = {
  "monogram-white": {
    src: "/images/brand/official/white/webp/fko-01-monogram-white.webp",
    width: 800,
    height: 800,
    alt: "FKO Monogram",
  },
  "monogram-black": {
    src: "/images/brand/official/black/webp/fko-01-monogram-black.webp",
    width: 800,
    height: 800,
    alt: "FKO Monogram",
  },
  "wordmark-white": {
    src: "/images/brand/official/white/webp/fko-02-wordmark-white.webp",
    width: 1040,
    height: 260,
    alt: "FKO",
  },
  "wordmark-black": {
    src: "/images/brand/official/black/webp/fko-02-wordmark-black.webp",
    width: 1040,
    height: 260,
    alt: "FKO",
  },
  "horizontal-white": {
    src: "/images/brand/official/white/webp/fko-03-horizontal-white.webp",
    width: 1400,
    height: 300,
    alt: "FKO",
  },
  "horizontal-black": {
    src: "/images/brand/official/black/webp/fko-03-horizontal-black.webp",
    width: 1400,
    height: 300,
    alt: "FKO",
  },
  "stacked-white": {
    src: "/images/brand/official/white/webp/fko-04-stacked-white.webp",
    width: 900,
    height: 760,
    alt: "FKO",
  },
  "stacked-black": {
    src: "/images/brand/official/black/webp/fko-04-stacked-black.webp",
    width: 900,
    height: 760,
    alt: "FKO",
  },
  "edition-stacked-white": {
    src: "/images/brand/official/white/webp/fko-05-edition-stacked-white.webp",
    width: 1000,
    height: 880,
    alt: "FKO ÉDITION",
  },
  "edition-stacked-black": {
    src: "/images/brand/official/black/webp/fko-05-edition-stacked-black.webp",
    width: 1000,
    height: 880,
    alt: "FKO ÉDITION",
  },
  "edition-horizontal-white": {
    src: "/images/brand/official/white/webp/fko-06-edition-horizontal-white.webp",
    width: 1440,
    height: 440,
    alt: "FKO ÉDITION",
  },
  "edition-horizontal-black": {
    src: "/images/brand/official/black/webp/fko-06-edition-horizontal-black.webp",
    width: 1440,
    height: 440,
    alt: "FKO ÉDITION",
  },
} as const;

export type BrandLogoVariant = keyof typeof BRAND_LOGO_VARIANTS;

interface BrandLogoProps {
  variant: BrandLogoVariant;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  alt?: string;
}

/**
 * Renders an official standalone FKO ÉDITION WebP logo asset via next/image.
 */
export function BrandLogo({ variant, className, style, priority = false, alt }: BrandLogoProps) {
  const asset = BRAND_LOGO_VARIANTS[variant];
  return (
    <Image
      src={asset.src}
      alt={alt ?? asset.alt}
      width={asset.width}
      height={asset.height}
      unoptimized
      priority={priority}
      className={className}
      style={style}
    />
  );
}
