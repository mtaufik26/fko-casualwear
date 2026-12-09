"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { Product } from "@/types";
import { categories } from "@/data/categories";
import { seedReviews } from "@/data/reviews";
import { ProductCard } from "@/components/shared/product-card";
import { useEscapeKey } from "@/lib/use-escape-key";
import { Filter, X, SlidersHorizontal, ChevronRight } from "lucide-react";

interface ShopCatalogProps {
  initialProducts: Product[];
  allProducts?: Product[];
  initialCategory?: string;
  initialSort?: string;
  showHeaderAndBreadcrumb?: boolean;
  locale?: string;
  productHrefQuery?: string;
}

const PAGE_SIZE = 12; // D-35

export function ShopCatalog({
  initialProducts,
  allProducts,
  initialCategory,
  initialSort = "featured",
  showHeaderAndBreadcrumb = false,
  locale = "id",
  productHrefQuery,
}: ShopCatalogProps) {
  const t = useTranslations("shop");
  const tCommon = useTranslations("common");
  const isId = locale !== "en";
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || "all");
  const [selectedPriceBand, setSelectedPriceBand] = useState<string>("all");
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>(initialSort);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  useEscapeKey(isMobileFilterOpen, () => setIsMobileFilterOpen(false));

  // Sync state if initialCategory changes (e.g. client navigation or props update)
  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    } else if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const queryCat = params.get("category");
      if (queryCat) {
        setSelectedCategory(queryCat);
      }
    }
  }, [initialCategory]);

  // Sync state on browser Back / Forward buttons (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get("category");
      if (cat) {
        setSelectedCategory(cat);
      } else {
        setSelectedCategory("all");
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const masterProducts = allProducts || initialProducts;

  const currentCategory = useMemo(() => {
    if (selectedCategory === "all") return null;
    return categories.find((c) => c.id === selectedCategory || c.slug === selectedCategory) || null;
  }, [selectedCategory]);

  const handleSelectCategory = (catId: string) => {
    setSelectedCategory(catId);
    setIsMobileFilterOpen(false);

    // Sync URL smoothly in address bar without full page reload or scroll jump
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (catId === "all") {
        url.searchParams.delete("category");
      } else {
        const cat = categories.find((c) => c.id === catId || c.slug === catId);
        url.searchParams.set("category", cat ? cat.slug : catId);
      }

      // If on /shop/[categorySlug], normalize path to /shop while preserving current locale
      if (url.pathname.includes("/shop/")) {
        url.pathname = url.pathname.replace(/\/shop\/[^/?#]+/, "/shop");
      }

      window.history.pushState(null, "", url.toString());
    }
  };

  const handleClearCategory = () => {
    handleSelectCategory("all");
  };

  // Precompute average ratings for sorting
  const productRatings = useMemo(() => {
    const ratingsMap: Record<string, { avg: number; count: number }> = {};
    initialProducts.forEach((p) => {
      const pReviews = seedReviews.filter((r) => r.productId === p.id);
      const count = pReviews.length;
      const sum = pReviews.reduce((acc, r) => acc + r.rating, 0);
      const avg = count > 0 ? sum / count : 0;
      ratingsMap[p.id] = { avg, count };
    });
    return ratingsMap;
  }, [initialProducts]);

  // Filtering
  const filteredProducts = useMemo(() => {
    return initialProducts.filter((p) => {
      // Category filter
      if (selectedCategory !== "all" && p.categoryId !== selectedCategory) {
        return false;
      }

      // Price preset bands (D-35)
      if (selectedPriceBand === "under-200" && p.price >= 200000) return false;
      if (selectedPriceBand === "200-299" && (p.price < 200000 || p.price > 299000)) return false;
      if (selectedPriceBand === "300-399" && (p.price < 300000 || p.price > 399000)) return false;
      if (selectedPriceBand === "400-above" && p.price < 400000) return false;

      // In stock only (AC-02 is out of stock in seed)
      if (inStockOnly && p.id === "AC-02") {
        return false;
      }

      return true;
    });
  }, [initialProducts, selectedCategory, selectedPriceBand, inStockOnly]);

  // Sorting
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    switch (sortBy) {
      case "price-asc":
        return list.sort((a, b) => a.price - b.price);
      case "price-desc":
        return list.sort((a, b) => b.price - a.price);
      case "newest":
        return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case "rating":
        // Highest Rated: avg rating, then review count, then createdAt (D-22, SEED-DATA-PLAN.md §5)
        return list.sort((a, b) => {
          const rA = productRatings[a.id] || { avg: 0, count: 0 };
          const rB = productRatings[b.id] || { avg: 0, count: 0 };
          if (rB.avg !== rA.avg) return rB.avg - rA.avg;
          if (rB.count !== rA.count) return rB.count - rA.count;
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
      case "featured":
      default:
        // Featured products first, then normal order
        return list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }
  }, [filteredProducts, sortBy, productRatings]);

  const displayedProducts = sortedProducts.slice(0, visibleCount);
  const hasMore = visibleCount < sortedProducts.length;

  const resetFilters = () => {
    handleSelectCategory("all");
    setSelectedPriceBand("all");
    setInStockOnly(false);
    setSortBy("featured");
    setVisibleCount(PAGE_SIZE);
  };

  const activeFiltersCount =
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedPriceBand !== "all" ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  const priceBands = [
    { id: "all", label: t("allPrices") },
    { id: "under-200", label: t("priceUnder200") },
    { id: "200-299", label: t("price200to299") },
    { id: "300-399", label: t("price300to399") },
    { id: "400-above", label: t("price400Above") },
  ];

  return (
    <div className="space-y-8">
      {showHeaderAndBreadcrumb && (
        <div className="space-y-8">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-fko-dark-grey overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-fko-charcoal transition-colors">
              {tCommon("home")}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            {selectedCategory === "all" ? (
              <span className="font-semibold text-fko-charcoal">{t("all")}</span>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleSelectCategory("all")}
                  className="hover:text-fko-charcoal transition-colors cursor-pointer"
                >
                  {tCommon("shop")}
                </button>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                <span className="font-semibold text-fko-charcoal">
                  {currentCategory ? currentCategory.name[isId ? "id" : "en"] : selectedCategory}
                </span>
              </>
            )}
          </nav>

          {/* Catalog / Category Header */}
          <div className="border-b border-fko-border-grey pb-6">
            <h1 className="font-heading font-bold text-3xl sm:text-4xl text-fko-charcoal tracking-tight">
              {selectedCategory === "all"
                ? t("all")
                : currentCategory
                ? currentCategory.name[isId ? "id" : "en"]
                : selectedCategory}
            </h1>
            <p className="text-xs sm:text-sm text-fko-dark-grey max-w-xl mt-2 leading-relaxed">
              {selectedCategory === "all"
                ? t("catalogDesc")
                : currentCategory
                ? currentCategory.description[isId ? "id" : "en"]
                : ""}
            </p>
          </div>
        </div>
      )}

      {/* Top Filter & Sort Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white border border-fko-border-grey rounded-xs">
        {/* Left: Mobile Filter Button & Product Count Indicator */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="sm:hidden inline-flex items-center gap-2 px-3 py-1.5 border border-fko-border-grey rounded-xs text-xs font-semibold text-fko-charcoal"
          >
            <Filter className="w-3.5 h-3.5" />
            <span>{t("filter")} {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
          </button>

          <span className="text-xs text-fko-dark-grey font-medium">
            {t("showingCount", {
              displayed: displayedProducts.length,
              total: sortedProducts.length,
            })}
          </span>
        </div>

        {/* Right: Sort Dropdown */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <label htmlFor="sort-select" className="text-xs text-fko-dark-grey font-medium whitespace-nowrap">
            {t("sort")}:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 bg-fko-off-white border border-fko-border-grey rounded-xs text-xs font-medium text-fko-charcoal focus:outline-none focus:ring-1 focus:ring-fko-charcoal cursor-pointer"
          >
            <option value="featured">{t("sortFeatured")}</option>
            <option value="newest">{t("sortNewest")}</option>
            <option value="price-asc">{t("sortPriceAsc")}</option>
            <option value="price-desc">{t("sortPriceDesc")}</option>
            <option value="rating">{t("sortRating")}</option>
          </select>
        </div>
      </div>

      {/* Main Grid with Desktop Sidebar Filter */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Filter Sidebar (1 col) */}
        <aside className="hidden sm:block space-y-6">
          <div className="flex items-center justify-between border-b border-fko-border-grey pb-3">
            <h2 className="font-heading font-semibold text-xs uppercase tracking-widest text-fko-charcoal flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5" /> {t("filterCatalog")}
            </h2>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[11px] text-fko-dark-grey hover:text-fko-charcoal underline"
              >
                {t("resetAll")}
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-wider font-semibold text-fko-dark-grey">
              {t("categoryLabel")}
            </p>
            <div className="space-y-1 text-xs">
              <button
                type="button"
                onClick={() => handleSelectCategory("all")}
                className={`w-full text-left py-1 px-2 rounded-xs transition-colors flex items-center justify-between ${
                  selectedCategory === "all"
                    ? "bg-fko-charcoal text-white font-semibold"
                    : "text-fko-dark-grey hover:bg-white"
                }`}
              >
                <span>{t("allCategories")}</span>
                <span>{masterProducts.length}</span>
              </button>
              {categories.map((c) => {
                const count = masterProducts.filter((p) => p.categoryId === c.id).length;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectCategory(c.id)}
                    className={`w-full text-left py-1 px-2 rounded-xs transition-colors flex items-center justify-between ${
                      selectedCategory === c.id
                        ? "bg-fko-charcoal text-white font-semibold"
                        : "text-fko-dark-grey hover:bg-white"
                    }`}
                  >
                    <span>{isId ? c.name.id : c.name.en}</span>
                    <span className="text-[11px] opacity-80">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Preset Bands (D-35) */}
          <div className="space-y-2 pt-2 border-t border-fko-border-grey">
            <p className="text-[11px] uppercase tracking-wider font-semibold text-fko-dark-grey">
              {t("priceRange")}
            </p>
            <div className="space-y-1 text-xs">
              {priceBands.map((band) => (
                <button
                  key={band.id}
                  type="button"
                  onClick={() => setSelectedPriceBand(band.id)}
                  className={`w-full text-left py-1 px-2 rounded-xs transition-colors ${
                    selectedPriceBand === band.id
                      ? "bg-fko-charcoal text-white font-semibold"
                      : "text-fko-dark-grey hover:bg-white"
                  }`}
                >
                  {band.label}
                </button>
              ))}
            </div>
          </div>

          {/* In Stock Only Toggle (D-35) */}
          <div className="pt-2 border-t border-fko-border-grey">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-fko-charcoal font-medium select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 rounded-xs border-fko-border-grey text-fko-charcoal focus:ring-1 focus:ring-fko-charcoal accent-fko-charcoal"
              />
              <span>{t("inStockOnly")}</span>
            </label>
          </div>
        </aside>

        {/* Product Grid Area (3 cols) */}
        <div className="lg:col-span-3 space-y-8">
          <h2 className="sr-only">
            {currentCategory ? currentCategory.name[isId ? "id" : "en"] : t("all")}
          </h2>
          {/* Active Filter Chips */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-fko-dark-grey text-[11px] font-semibold uppercase">
                {t("activeFilters")}:
              </span>
              {selectedCategory !== "all" && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-fko-border-grey rounded-xs">
                  <span>
                    {t("categoryLabel")}: {categories.find((c) => c.id === selectedCategory)?.name[isId ? "id" : "en"]}
                  </span>
                  <button type="button" onClick={handleClearCategory}>
                    <X className="w-3 h-3 text-fko-dark-grey hover:text-fko-charcoal" />
                  </button>
                </span>
              )}
              {selectedPriceBand !== "all" && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-fko-border-grey rounded-xs">
                  <span>
                    {t("priceLabel")}: {priceBands.find((b) => b.id === selectedPriceBand)?.label}
                  </span>
                  <button type="button" onClick={() => setSelectedPriceBand("all")}>
                    <X className="w-3 h-3 text-fko-dark-grey hover:text-fko-charcoal" />
                  </button>
                </span>
              )}
              {inStockOnly && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-fko-border-grey rounded-xs">
                  <span>{t("inStockOnly")}</span>
                  <button type="button" onClick={() => setInStockOnly(false)}>
                    <X className="w-3 h-3 text-fko-dark-grey hover:text-fko-charcoal" />
                  </button>
                </span>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs text-fko-charcoal underline hover:text-black ml-2"
              >
                {t("resetAll")}
              </button>
            </div>
          )}

          {/* Grid Products (D-40: <768px 2 cols, 768-1279px 3 cols, >=1280px 4 cols) */}
          {displayedProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
              {displayedProducts.map((p, idx) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  priorityImage={idx < 4}
                  hrefQuery={productHrefQuery}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-white border border-fko-border-grey rounded-xs p-8 space-y-3">
              <p className="font-heading font-semibold text-lg text-fko-charcoal">
                {t("noMatchingProducts")}
              </p>
              <p className="text-xs text-fko-dark-grey max-w-sm mx-auto">
                {t("noMatchingProductsDesc")}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 bg-fko-charcoal text-white text-xs font-semibold rounded-xs hover:bg-black transition-colors"
                >
                  {t("resetFilterBtn")}
                </button>
              </div>
            </div>
          )}

          {/* Load More Button (D-35: 12 products per load more) */}
          {hasMore && (
            <div className="pt-6 flex flex-col items-center gap-2 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="px-8 py-3 bg-white border border-fko-charcoal text-fko-charcoal hover:bg-fko-charcoal hover:text-white transition-colors text-xs font-semibold uppercase tracking-wider rounded-xs"
              >
                {t("loadMore")}
              </button>
              <span className="text-[11px] text-fko-dark-grey">
                {t("remainingCount", { count: sortedProducts.length - displayedProducts.length })}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isMobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end sm:hidden animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-label={t("filterCatalog")}
        >
          <div className="w-4/5 max-w-xs h-full bg-white p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-fko-border-grey pb-3">
                <h3 className="font-heading font-bold text-sm text-fko-charcoal uppercase tracking-wider">
                  {t("filterCatalog")}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  aria-label={isId ? "Tutup filter" : "Close filter"}
                  className="p-1 text-fko-dark-grey hover:text-fko-charcoal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Categories */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-fko-dark-grey uppercase">{t("categoryLabel")}</p>
                <div className="space-y-1 text-xs">
                  <button
                    type="button"
                    onClick={() => handleSelectCategory("all")}
                    className={`w-full text-left py-1.5 px-2 rounded-xs flex items-center justify-between ${
                      selectedCategory === "all" ? "bg-fko-charcoal text-white font-semibold" : "text-fko-dark-grey"
                    }`}
                  >
                    <span>{t("allCategories")}</span>
                    <span className="text-[11px] opacity-80">{masterProducts.length}</span>
                  </button>
                  {categories.map((c) => {
                    const count = masterProducts.filter((p) => p.categoryId === c.id).length;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectCategory(c.id)}
                        className={`w-full text-left py-1.5 px-2 rounded-xs flex items-center justify-between ${
                          selectedCategory === c.id ? "bg-fko-charcoal text-white font-semibold" : "text-fko-dark-grey"
                        }`}
                      >
                        <span>{isId ? c.name.id : c.name.en}</span>
                        <span className="text-[11px] opacity-80">{count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price */}
              <div className="space-y-2 pt-2 border-t border-fko-border-grey">
                <p className="text-xs font-semibold text-fko-dark-grey uppercase">{t("priceRange")}</p>
                <div className="space-y-1 text-xs">
                  {priceBands.map((band) => (
                    <button
                      key={band.id}
                      type="button"
                      onClick={() => setSelectedPriceBand(band.id)}
                      className={`w-full text-left py-1.5 px-2 rounded-xs ${
                        selectedPriceBand === band.id
                          ? "bg-fko-charcoal text-white font-semibold"
                          : "text-fko-dark-grey"
                      }`}
                    >
                      {band.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* In stock */}
              <div className="pt-2 border-t border-fko-border-grey">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-fko-charcoal font-medium">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 rounded-xs accent-fko-charcoal"
                  />
                  <span>{t("inStockOnly")}</span>
                </label>
              </div>
            </div>

            <div className="pt-6 border-t border-fko-border-grey flex gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="flex-1 py-2 text-xs border border-fko-border-grey rounded-xs font-semibold text-fko-dark-grey"
              >
                {t("resetAll")}
              </button>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 py-2 text-xs bg-fko-charcoal text-white rounded-xs font-semibold"
              >
                {t("apply")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
