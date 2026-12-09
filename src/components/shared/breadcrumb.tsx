"use client";

import React, { Suspense } from "react";
import { Link } from "@/i18n/routing";
import { useSearchParams, ReadonlyURLSearchParams } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { BreadcrumbItem, buildProductTrail } from "@/lib/navigation";

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center gap-1.5 text-xs text-fko-dark-grey overflow-x-auto whitespace-nowrap ${className}`.trim()}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        const labelClasses = [
          isLast ? "font-semibold text-fko-charcoal" : "",
          item.isMono ? "font-mono" : "",
          item.truncate ? "truncate max-w-[240px] sm:max-w-none" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 shrink-0" />}
            {!isLast && item.href ? (
              <Link
                href={item.href}
                className={`hover:text-fko-charcoal transition-colors ${item.truncate ? "truncate max-w-[200px] sm:max-w-none" : ""}`.trim()}
              >
                {item.label}
              </Link>
            ) : !isLast && item.onClick ? (
              <button
                type="button"
                onClick={item.onClick}
                className="hover:text-fko-charcoal transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ) : (
              <span className={labelClasses}>{item.label}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

interface SearchParamsBreadcrumbProps {
  buildItems: (searchParams: ReadonlyURLSearchParams | null) => BreadcrumbItem[];
  className?: string;
}

function SearchParamsBreadcrumbInner({ buildItems, className }: SearchParamsBreadcrumbProps) {
  const searchParams = useSearchParams();
  return <Breadcrumb items={buildItems(searchParams)} className={className} />;
}

export function ContextualBreadcrumb({ buildItems, className }: SearchParamsBreadcrumbProps) {
  const fallbackItems = buildItems(null);
  return (
    <Suspense fallback={<Breadcrumb items={fallbackItems} className={className} />}>
      <SearchParamsBreadcrumbInner buildItems={buildItems} className={className} />
    </Suspense>
  );
}

interface ProductBreadcrumbProps {
  categorySlug?: string | null;
  categoryName: string;
  productName: string;
  collectionsMap: Record<string, string>;
  labels: {
    home: string;
    shop: string;
    collections: string;
    lookbook: string;
    search: string;
    wishlist: string;
  };
}

function ProductBreadcrumbInner(props: ProductBreadcrumbProps) {
  const searchParams = useSearchParams();
  const from = searchParams.get("from");
  const collectionSlug = searchParams.get("collection");
  const searchQuery = searchParams.get("q");

  const items = buildProductTrail({
    from,
    collectionSlug,
    collectionName: collectionSlug ? props.collectionsMap[collectionSlug] || collectionSlug : null,
    searchQuery,
    categorySlug: props.categorySlug,
    categoryName: props.categoryName,
    productName: props.productName,
    labels: props.labels,
  });

  return <Breadcrumb items={items} />;
}

export function ProductBreadcrumb(props: ProductBreadcrumbProps) {
  const defaultItems = buildProductTrail({
    categorySlug: props.categorySlug,
    categoryName: props.categoryName,
    productName: props.productName,
    labels: props.labels,
  });

  return (
    <Suspense fallback={<Breadcrumb items={defaultItems} />}>
      <ProductBreadcrumbInner {...props} />
    </Suspense>
  );
}

