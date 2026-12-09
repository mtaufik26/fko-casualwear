"use client";

import React, { useState } from "react";
import { Product } from "@/types";
import { VariantSelector } from "@/components/product/variant-selector";
import { SizeGuideModal } from "@/components/product/size-guide-modal";
import { CareGuideModal } from "@/components/product/care-guide-modal";

interface VariantSelectorWrapperProps {
  product: Product;
  currentLocale: string;
}

export function VariantSelectorWrapper({
  product,
  currentLocale,
}: VariantSelectorWrapperProps) {
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isCareGuideOpen, setIsCareGuideOpen] = useState(false);

  return (
    <>
      <VariantSelector
        product={product}
        currentLocale={currentLocale}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        onOpenCareGuide={() => setIsCareGuideOpen(true)}
      />

      {/* Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        sizeGuideId={product.sizeGuideId}
        productName={product.name}
      />

      {/* Care Guide Modal */}
      <CareGuideModal
        isOpen={isCareGuideOpen}
        onClose={() => setIsCareGuideOpen(false)}
        productName={product.name}
        materials={product.materials}
        careInstructions={product.careInstructions}
        currentLocale={currentLocale}
      />
    </>
  );
}

