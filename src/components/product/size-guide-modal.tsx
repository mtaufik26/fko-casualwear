"use client";

import React, { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { X, Ruler } from "lucide-react";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  sizeGuideId: "tops" | "pants" | "accessories";
  productName: string;
}

export function SizeGuideModal({
  isOpen,
  onClose,
  sizeGuideId,
  productName,
}: SizeGuideModalProps) {
  const t = useTranslations("sizeGuide");
  const modalRef = useRef<HTMLDivElement>(null);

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
      aria-labelledby="size-guide-title"
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-white border border-fko-border-grey rounded-xs p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-fko-border-grey">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-fko-charcoal" />
            <div>
              <h2 id="size-guide-title" className="font-heading text-lg font-bold text-fko-charcoal">
                {t("title")}
              </h2>
              <p className="text-xs text-fko-dark-grey mt-0.5">{productName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-sm text-fko-dark-grey hover:text-fko-charcoal hover:bg-fko-off-white transition-colors"
            aria-label={t("close")}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content based on category */}
        <div className="mt-6 space-y-6">
          {sizeGuideId === "tops" && (
            <div>
              <p className="text-xs text-fko-dark-grey mb-3">
                {t("flatMeasurementNote")}
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-fko-charcoal/20 bg-fko-off-white text-fko-charcoal font-semibold">
                      <th className="py-2.5 px-3">{t("sizeCol")}</th>
                      <th className="py-2.5 px-3">{t("chestWidth")}</th>
                      <th className="py-2.5 px-3">{t("bodyLength")}</th>
                      <th className="py-2.5 px-3">{t("sleeveLength")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-fko-border-grey text-fko-dark-grey">
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-fko-charcoal">S</td>
                      <td className="py-2.5 px-3">54</td>
                      <td className="py-2.5 px-3">68</td>
                      <td className="py-2.5 px-3">22</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-fko-charcoal">M</td>
                      <td className="py-2.5 px-3">56</td>
                      <td className="py-2.5 px-3">70</td>
                      <td className="py-2.5 px-3">23</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-fko-charcoal">L</td>
                      <td className="py-2.5 px-3">58</td>
                      <td className="py-2.5 px-3">72</td>
                      <td className="py-2.5 px-3">24</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-fko-charcoal">XL</td>
                      <td className="py-2.5 px-3">61</td>
                      <td className="py-2.5 px-3">74</td>
                      <td className="py-2.5 px-3">25</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-fko-charcoal">XXL</td>
                      <td className="py-2.5 px-3">64</td>
                      <td className="py-2.5 px-3">76</td>
                      <td className="py-2.5 px-3">26</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-4 p-3.5 bg-fko-off-white/80 rounded-xs text-[11px] text-fko-dark-grey space-y-1">
                <p className="font-semibold text-fko-charcoal">{t("topsTipTitle")}</p>
                <p>{t("topsTip1")}</p>
                <p>{t("topsTip2")}</p>
              </div>
            </div>
          )}

          {sizeGuideId === "pants" && (
            <div>
              <p className="text-xs text-fko-dark-grey mb-3">
                {t("pantsNote")}
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-fko-charcoal/20 bg-fko-off-white text-fko-charcoal font-semibold">
                      <th className="py-2.5 px-3">{t("sizeCol")}</th>
                      <th className="py-2.5 px-3">{t("waist")}</th>
                      <th className="py-2.5 px-3">{t("pantsLength")}</th>
                      <th className="py-2.5 px-3">{t("thighWidth")}</th>
                      <th className="py-2.5 px-3">{t("legOpening")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-fko-border-grey text-fko-dark-grey">
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-fko-charcoal">28</td>
                      <td className="py-2.5 px-3">76</td>
                      <td className="py-2.5 px-3">98</td>
                      <td className="py-2.5 px-3">30</td>
                      <td className="py-2.5 px-3">18</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-fko-charcoal">30</td>
                      <td className="py-2.5 px-3">80</td>
                      <td className="py-2.5 px-3">99</td>
                      <td className="py-2.5 px-3">31</td>
                      <td className="py-2.5 px-3">19</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-fko-charcoal">32</td>
                      <td className="py-2.5 px-3">84</td>
                      <td className="py-2.5 px-3">101</td>
                      <td className="py-2.5 px-3">32</td>
                      <td className="py-2.5 px-3">20</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-fko-charcoal">34</td>
                      <td className="py-2.5 px-3">89</td>
                      <td className="py-2.5 px-3">102</td>
                      <td className="py-2.5 px-3">33</td>
                      <td className="py-2.5 px-3">21</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-fko-charcoal">36</td>
                      <td className="py-2.5 px-3">94</td>
                      <td className="py-2.5 px-3">104</td>
                      <td className="py-2.5 px-3">34</td>
                      <td className="py-2.5 px-3">22</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {sizeGuideId === "accessories" && (
            <div className="space-y-4 text-xs text-fko-dark-grey">
              <p>
                {t("accessoriesDesc")}
              </p>
              <div className="p-4 bg-fko-off-white border border-fko-border-grey rounded-xs space-y-2">
                <p className="font-semibold text-fko-charcoal">{t("accessoriesSuitability")}</p>
                <p>{t("hatTip")}</p>
                <p>{t("bagTip")}</p>
                <p>{t("beltTip")}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Button */}
        <div className="mt-8 pt-4 border-t border-fko-border-grey flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-fko-charcoal text-white text-xs font-semibold uppercase tracking-wider rounded-xs hover:bg-fko-dark-grey transition-colors"
          >
            {t("gotIt")}
          </button>
        </div>
      </div>
    </div>
  );
}
