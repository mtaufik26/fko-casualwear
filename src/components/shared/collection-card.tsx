"use client";

import React from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import { Collection } from "@/types";
import { ArrowRight } from "lucide-react";

export function CollectionCard({ collection }: { collection: Collection }) {
  const t = useTranslations("collections");
  const locale = useLocale() as "id" | "en";
  const theme = collection.theme[locale] || collection.theme.id;
  const description = collection.description[locale] || collection.description.id;

  return (
    <div className="group flex flex-col bg-white border border-fko-border-grey rounded-xs overflow-hidden">
      <Link
        href={`/collections/${collection.slug}`}
        className="relative block aspect-[3/2] bg-fko-off-white overflow-hidden"
      >
        <Image
          src={`/images/collections/${collection.slug}/${collection.edition}-cover.svg`}
          alt={collection.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-103"
        />
        <div className="absolute top-3 left-3 bg-fko-charcoal text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs">
          {t("edition", { edition: collection.edition })}
        </div>
      </Link>

      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-semibold tracking-widest text-fko-dark-grey">
            {theme}
          </span>
          <h3 className="font-heading font-bold text-lg text-fko-charcoal mt-1">
            {collection.name}
          </h3>
          <p className="text-xs text-fko-dark-grey leading-relaxed mt-2 line-clamp-3">
            {description}
          </p>
        </div>

        <Link
          href={`/collections/${collection.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-fko-charcoal hover:underline"
        >
          <span>{t("exploreCollection")}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
