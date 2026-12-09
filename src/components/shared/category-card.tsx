"use client";

import React from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useLocale } from "next-intl";
import { Category } from "@/types";
import { ArrowUpRight } from "lucide-react";

export function CategoryCard({ category }: { category: Category }) {
  const locale = useLocale() as "id" | "en";
  const name = category.name[locale] || category.name.id;
  const description = category.description[locale] || category.description.id;

  return (
    <Link
      href={`/shop/${category.slug}`}
      className="group relative block aspect-[4/5] bg-fko-off-white overflow-hidden border border-fko-border-grey rounded-xs"
    >
      <Image
        src={`/images/categories/${category.slug}.svg`}
        alt={name}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-4 sm:p-5 text-white transition-opacity">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-semibold text-sm sm:text-base tracking-wide">
              {name}
            </h3>
            <p className="text-[11px] text-fko-border-grey line-clamp-1 mt-0.5">
              {description}
            </p>
          </div>
          <span className="p-1.5 rounded-full bg-white/20 backdrop-blur-xs group-hover:bg-white group-hover:text-fko-charcoal transition-all">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
