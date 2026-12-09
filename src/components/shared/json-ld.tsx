import React from "react";

interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders Schema.org JSON-LD safely in Server Components.
 * Blueprint D-39 permits only WebSite and BreadcrumbList schemas.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

