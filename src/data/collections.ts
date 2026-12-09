import { Collection } from "@/types";

export const collections: Collection[] = [
  {
    id: "collection-01",
    slug: "collection-01",
    edition: "01",
    name: "Collection 01",
    theme: {
      id: "Fondasi Bentuk & Kenyamanan Harian",
      en: "Foundational Form & Daily Ease",
    },
    description: {
      id: "Koleksi perdana yang menetapkan siluet dasar FKO: potongan rileks, bahan katun alami, dan palet warna netral yang bersahaja.",
      en: "The inaugural release establishing FKO's core silhouettes: relaxed cuts, tactile natural fabrics, and muted tonal palettes.",
    },
    coverImage: "/images/collections/collection-01/01-cover.svg",
    lookbookImages: [
      "/images/collections/collection-01/lookbook-01.svg",
      "/images/collections/collection-01/lookbook-02.svg",
    ],
  },
  {
    id: "collection-02",
    slug: "collection-02",
    edition: "02",
    name: "Collection 02",
    theme: {
      id: "Tekstur & Transisi Musim",
      en: "Tactile Layers & Transitional Wear",
    },
    description: {
      id: "Edisi kedua mengeksplorasi perpaduan tekstur poplin padat, katun heavyweight, dan celana kargo minimalis untuk aktivitas urban dinamis.",
      en: "The second edition explores structured poplins, dense heavyweight jerseys, and refined cargo tailoring for dynamic urban settings.",
    },
    coverImage: "/images/collections/collection-02/02-cover.svg",
    lookbookImages: [
      "/images/collections/collection-02/lookbook-01.svg",
      "/images/collections/collection-02/lookbook-02.svg",
    ],
  },
  {
    id: "collection-03",
    slug: "collection-03",
    edition: "03",
    name: "Collection 03",
    theme: {
      id: "Siluet Kontemporer & Detail Presisi",
      en: "Contemporary Silhouettes & Refined Utility",
    },
    description: {
      id: "Edisi terbaru menghadirkan potongan boxy kontemporer, vest empuk berbobot ringan, dan rajutan ringer beraksen tenang.",
      en: "The latest edition introduces boxy contemporary cuts, lightweight padded outerwear, and restrained ringer accents.",
    },
    coverImage: "/images/collections/collection-03/03-cover.svg",
    lookbookImages: [
      "/images/collections/collection-03/lookbook-01.svg",
      "/images/collections/collection-03/lookbook-02.svg",
    ],
  },
];

