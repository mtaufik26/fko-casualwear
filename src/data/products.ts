import { Product, ProductVariant, ProductImage } from "@/types";

// Helper to generate variants for a product
function createVariants(
  productId: string,
  productSku: string,
  colors: { id: string }[],
  sizes: string[]
): ProductVariant[] {
  const variants: ProductVariant[] = [];
  for (const color of colors) {
    for (const size of sizes) {
      const sku = `${productSku}-${color.id}-${size}`;
      variants.push({
        id: sku,
        productId,
        sku,
        size,
        colorId: color.id,
      });
    }
  }
  return variants;
}

// Helper to generate structured placeholder image records
function createProductImages(
  slug: string,
  productName: string,
  colors: { id: string; label: { id: string; en: string } }[]
): ProductImage[] {
  const images: ProductImage[] = [];
  colors.forEach((c) => {
    images.push({
      src: `/images/products/${slug}/${slug}-${c.id}-01.svg`,
      colorId: c.id,
      alt: {
        id: `${productName}, warna ${c.label.id}, tampilan depan studio`,
        en: `${productName}, ${c.label.en}, studio front view`,
      },
      kind: "studio",
      isPlaceholder: true,
    });
    images.push({
      src: `/images/products/${slug}/${slug}-${c.id}-02.svg`,
      colorId: c.id,
      alt: {
        id: `${productName}, warna ${c.label.id}, detail tekstur bahan`,
        en: `${productName}, ${c.label.en}, fabric texture detail`,
      },
      kind: "detail",
      isPlaceholder: true,
    });
  });
  return images;
}

export const products: Product[] = [
  // ==========================================
  // T-SHIRTS (8)
  // ==========================================
  {
    id: "TS-01",
    sku: "FKO-TS-01",
    slug: "fko-relaxed-t-shirt-ts-01",
    name: "FKO Relaxed T-Shirt (TS-01)",
    categoryId: "t-shirts",
    collectionId: "collection-01",
    price: 169000,
    shortDescription: {
      id: "Kaos potongan rileks berbahan katun combed 24s dengan drop shoulder lembut.",
      en: "A relaxed cut t-shirt tailored from 24s combed cotton with subtle drop shoulders.",
    },
    description: {
      id: "FKO Relaxed T-Shirt (TS-01) dirancang sebagai pakaian esensial sehari-hari. Menggunakan serat katun combed 24s berbobot seimbang, kaos ini menawarkan sirkulasi udara optimal dan jatuhan kain yang rapi tanpa terasa kaku. Jahitan kerah diperkuat dengan teknik double-needle stitching untuk ketahanan bentuk jangka panjang.",
      en: "FKO Relaxed T-Shirt (TS-01) is engineered as an everyday wardrobe cornerstone. Cut from balanced 24s combed cotton, it offers breathability and a natural drape without stiffness. Features reinforced double-needle collar binding for lasting shape retention.",
    },
    colors: [
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
      { id: "off-white", label: { id: "Off White", en: "Off White" }, hex: "#F5F5F5" },
      { id: "cool-grey", label: { id: "Cool Grey", en: "Cool Grey" }, hex: "#A3A3A3" },
    ],
    variants: [], // populated below
    images: [], // populated below
    materials: {
      id: "100% Katun Combed 24s (185 gsm), pre-shrunk.",
      en: "100% Combed Cotton 24s (185 gsm), pre-shrunk.",
    },
    fit: {
      id: "Relaxed fit dengan bahu sedikit jatuh (drop shoulder).",
      en: "Relaxed fit with a subtle dropped shoulder line.",
    },
    careInstructions: {
      id: "Cuci mesin air dingin secara terbalik. Jangan gunakan pemutih. Setrika suhu sedang bila perlu.",
      en: "Machine wash cold inside out. Do not bleach. Tumble dry low or hang dry. Warm iron if needed.",
    },
    highlights: [
      { id: "Kain katun combed 24s lembut dan bernapas", en: "Breathable, soft 24s combed cotton jersey" },
      { id: "Konstruksi kerah double-needle tahan melar", en: "Reinforced collar binding retains silhouette" },
      { id: "Jatuhan kain natural dan bebas gerak", en: "Balanced weight for effortless daily drape" },
    ],
    sizeGuideId: "tops",
    isFeatured: true,
    isNew: false,
    createdAt: "2026-01-15T08:00:00Z",
    relatedProductIds: ["TS-02", "PN-01", "HD-01", "OW-01"],
  },
  {
    id: "TS-02",
    sku: "FKO-TS-02",
    slug: "fko-boxy-t-shirt-ts-02",
    name: "FKO Boxy T-Shirt (TS-02)",
    categoryId: "t-shirts",
    collectionId: "collection-01",
    price: 189000,
    shortDescription: {
      id: "Kaos siluet boxy kontemporer dengan lengan lebih panjang dan kelim lurus rapi.",
      en: "A contemporary boxy t-shirt cut with elongated sleeves and a clean straight hem.",
    },
    description: {
      id: "Mengambil inspirasi dari potongan streetwear modern, kaos boxy ini memiliki torso yang lapang dengan panjang tubuh proporsional. Kain katun mid-weight memberikan struktur kokoh yang mempertahankan garis geometris tubuh saat dikenakan.",
      en: "Taking cues from architectural silhouettes, this boxy tee features a widened body and proportional torso length. Medium-weight cotton maintains clean structural lines throughout day-long wear.",
    },
    colors: [
      { id: "black", label: { id: "Hitam", en: "Black" }, hex: "#080808" },
      { id: "white", label: { id: "Putih", en: "White" }, hex: "#FFFFFF" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Ring-Spun (200 gsm).",
      en: "100% Ring-Spun Cotton (200 gsm).",
    },
    fit: {
      id: "Boxy fit, potongan melebar dengan panjang sedikit dipangkas.",
      en: "Boxy fit, wide chest with slightly cropped torso.",
    },
    careInstructions: {
      id: "Cuci dengan warna serupa. Keringkan di tempat teduh. Jangan disetrika langsung di atas label.",
      en: "Machine wash with like colors. Line dry in shade. Avoid direct heat on trims.",
    },
    highlights: [
      { id: "Potongan boxy tegas dan berkarakter", en: "Geometric boxy silhouette" },
      { id: "Bahan 200 gsm tidak terawang", en: "Substantial 200 gsm density preventing transparency" },
      { id: "Kelim bawah lurus dengan belahan samping halus", en: "Straight hem with refined side slits" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: false,
    createdAt: "2026-01-18T08:00:00Z",
    relatedProductIds: ["TS-01", "PN-02", "OW-01", "AC-01"],
  },
  {
    id: "TS-03",
    sku: "FKO-TS-03",
    slug: "fko-basic-crew-t-shirt-ts-03",
    name: "FKO Basic Crew T-Shirt (TS-03)",
    categoryId: "t-shirts",
    collectionId: "collection-01",
    price: 159000,
    shortDescription: {
      id: "Kaos crewneck klasik potongan reguler untuk kenyamanan berlapis sepanjang hari.",
      en: "A classic crewneck t-shirt with a regular silhouette designed for versatile layering.",
    },
    description: {
      id: "Pondasi pakaian harian yang dapat dipadankan dengan apa pun. Terbuat dari katun ringan 30s berkualitas tinggi yang lembut di kulit, cocok sebagai lapisan dalam kemeja maupun dipakai tunggal di cuaca hangat.",
      en: "The definitive daily essential crafted from lightweight 30s cotton jersey. Soft against the skin and ideal for clean base-layering under shirts or standalone summer wear.",
    },
    colors: [
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
      { id: "white", label: { id: "Putih", en: "White" }, hex: "#FFFFFF" },
      { id: "cool-grey", label: { id: "Cool Grey", en: "Cool Grey" }, hex: "#A3A3A3" },
      { id: "dark-navy", label: { id: "Dark Navy", en: "Dark Navy" }, hex: "#1E2530" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Combed Premium 30s (160 gsm).",
      en: "100% Premium Combed Cotton 30s (160 gsm).",
    },
    fit: {
      id: "Regular fit klasik, pas di badan tanpa terlalu ketat.",
      en: "Classic regular fit tailored smoothly through the chest.",
    },
    careInstructions: {
      id: "Cuci mesin lembut suhu rendah. Keringkan gantung. Setrika hangat.",
      en: "Gentle cycle machine wash cold. Hang dry. Warm iron.",
    },
    highlights: [
      { id: "Kain sejuk dan sangat lembut di kulit", en: "Breathable 160 gsm lightweight cotton" },
      { id: "Pilihan warna netral serbaguna", en: "Curated neutral colorways" },
      { id: "Kerah rib elastis yang rapi", en: "Elastic rib collar that maintains shape" },
    ],
    sizeGuideId: "tops",
    isFeatured: true,
    isNew: false,
    createdAt: "2026-01-20T08:00:00Z",
    relatedProductIds: ["SH-01", "PN-01", "HD-01", "AC-01"],
  },
  {
    id: "TS-04",
    sku: "FKO-TS-04",
    slug: "fko-pocket-t-shirt-ts-04",
    name: "FKO Pocket T-Shirt (TS-04)",
    categoryId: "t-shirts",
    collectionId: "collection-02",
    price: 179000,
    shortDescription: {
      id: "Kaos harian beraksen saku dada minimalis tanpa flap.",
      en: "An everyday tee enhanced with a minimalist, unadorned chest patch pocket.",
    },
    description: {
      id: "Menambahkan sentuhan fungsional pada tampilan kasual. Saku dada tunggal diposisikan secara presisi untuk estetika proporsional. Bahan katun katun medium-weight memberikan durabilitas tinggi untuk pemakaian aktif.",
      en: "Injecting subtle functional utility into casual wear. A clean patch pocket is placed precisely on the chest for balanced aesthetics, stitched from durable mid-weight jersey.",
    },
    colors: [
      { id: "olive", label: { id: "Olive", en: "Olive" }, hex: "#4B5320" },
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
      { id: "off-white", label: { id: "Off White", en: "Off White" }, hex: "#F5F5F5" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Combed 24s (180 gsm).",
      en: "100% Combed Cotton 24s (180 gsm).",
    },
    fit: {
      id: "Relaxed regular fit.",
      en: "Relaxed regular fit.",
    },
    careInstructions: {
      id: "Cuci dengan air dingin. Jangan disikat pada bagian saku.",
      en: "Machine wash cold. Do not scrub chest pocket directly.",
    },
    highlights: [
      { id: "Saku dada terstruktur minimalis", en: "Reinforced minimalist chest pocket" },
      { id: "Jahitan kelim rapi dan kuat", en: "Double-needle stitching at hem and cuffs" },
      { id: "Warna tahan pudar berkat pewarnaan reaktif", en: "Reactive dye for prolonged color vibrancy" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: false,
    createdAt: "2026-02-10T08:00:00Z",
    relatedProductIds: ["TS-05", "PN-03", "OW-03", "AC-02"],
  },
  {
    id: "TS-05",
    sku: "FKO-TS-05",
    slug: "fko-long-sleeve-t-shirt-ts-05",
    name: "FKO Long Sleeve T-Shirt (TS-05)",
    categoryId: "t-shirts",
    collectionId: "collection-02",
    price: 209000,
    shortDescription: {
      id: "Kaos lengan panjang dengan manset rajut bertekstur rapat.",
      en: "A long sleeve t-shirt finished with snug ribbed cuffs for clean layering.",
    },
    description: {
      id: "Sempurna untuk cuaca transisi atau malam yang sejuk. Potongan rileks dengan manset lengan ribbing yang memeluk pergelangan tangan dengan nyaman tanpa terasa menekan.",
      en: "Designed for cool transitional evenings. Offers a relaxed silhouette with comfortable ribbed cuffs that sit neatly around the wrists for easy layering.",
    },
    colors: [
      { id: "black", label: { id: "Hitam", en: "Black" }, hex: "#080808" },
      { id: "heather-grey", label: { id: "Heather Grey", en: "Heather Grey" }, hex: "#B8B8B8" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Pima Ring-Spun (190 gsm).",
      en: "100% Ring-Spun Pima Cotton (190 gsm).",
    },
    fit: {
      id: "Relaxed fit dengan panjang lengan proporsional.",
      en: "Relaxed fit with proportional sleeve length.",
    },
    careInstructions: {
      id: "Cuci mesin dingin, jemur mendatar untuk menjaga elastisitas manset.",
      en: "Machine wash cold, flat dry recommended to preserve cuff elasticity.",
    },
    highlights: [
      { id: "Manset rib tahan melar", en: "Durable ribbed cuffs that retain form" },
      { id: "Ideal untuk gaya layering bersahaja", en: "Versatile transitional layering staple" },
      { id: "Serat katun pima berkilau halus alami", en: "Smooth Pima cotton texture with natural sheen" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: false,
    createdAt: "2026-02-14T08:00:00Z",
    relatedProductIds: ["TS-06", "PN-03", "OW-02", "AC-02"],
  },
  {
    id: "TS-06",
    sku: "FKO-TS-06",
    slug: "fko-heavyweight-t-shirt-ts-06",
    name: "FKO Heavyweight T-Shirt (TS-06)",
    categoryId: "t-shirts",
    collectionId: "collection-02",
    price: 229000,
    shortDescription: {
      id: "Kaos katun tebal 16s berbobot substansial dengan draping kokoh.",
      en: "A substantial 16s heavyweight cotton tee with a structured architectural drape.",
    },
    description: {
      id: "Bagi yang menyukai kaos tebal berkarakter tegas. Kain katun 16s dengan gramasi 240 gsm memberikan drape kokoh yang tidak melekat pada tubuh, menghadirkan estetika utilitarian yang rapi dan awet bertahun-tahun.",
      en: "Crafted for enthusiasts of rigid, substantial textiles. The 240 gsm cotton jersey delivers a structured drape that falls cleanly away from the body for an enduring utilitarian aesthetic.",
    },
    colors: [
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
      { id: "off-white", label: { id: "Off White", en: "Off White" }, hex: "#F5F5F5" },
      { id: "washed-black", label: { id: "Washed Black", en: "Washed Black" }, hex: "#262626" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Carded Heavyweight 16s (240 gsm).",
      en: "100% Heavyweight Cotton 16s (240 gsm).",
    },
    fit: {
      id: "Relaxed structural fit.",
      en: "Relaxed structural fit.",
    },
    careInstructions: {
      id: "Cuci mesin dingin secara lembut. Jangan diperas kasar.",
      en: "Gentle machine wash cold. Do not wring harshly.",
    },
    highlights: [
      { id: "Gramasi 240 gsm sangat kokoh dan tahan lama", en: "Substantial 240 gsm heavyweight density" },
      { id: "Siluet tegak yang menutupi kontur tubuh", en: "Structured drape holding geometric posture" },
      { id: "Kerah tebal 1.25 inci dengan ribbing kuat", en: "1.25-inch sturdy ribbed neckband" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: false,
    createdAt: "2026-02-20T08:00:00Z",
    relatedProductIds: ["TS-04", "PN-02", "OW-03", "AC-02"],
  },
  {
    id: "TS-07",
    sku: "FKO-TS-07",
    slug: "fko-ringer-t-shirt-ts-07",
    name: "FKO Ringer T-Shirt (TS-07)",
    categoryId: "t-shirts",
    collectionId: "collection-03",
    price: 199000,
    shortDescription: {
      id: "Kaos bergaya retro modern dengan kontras aksen rib pada kerah dan manset.",
      en: "A refined modern ringer tee featuring tonal contrast binding at neck and cuffs.",
    },
    description: {
      id: "Sentuhan estetika vintage olahraga yang diterjemahkan ulang dalam gaya minimalis. Detail rib kontras yang tenang pada garis leher dan ujung lengan memberikan dimensi visual tanpa terlihat ramai.",
      en: "A restrained interpretation of vintage collegiate sportswear. Subtle tonal contrast ribbing at the neckband and sleeve cuffs adds balanced visual depth to minimal styling.",
    },
    colors: [
      { id: "off-white", label: { id: "Off White / Charcoal", en: "Off White / Charcoal" }, hex: "#F5F5F5" },
      { id: "cool-grey", label: { id: "Cool Grey / Black", en: "Cool Grey / Black" }, hex: "#A3A3A3" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Combed 24s dengan elastane ribbing.",
      en: "100% Combed Cotton 24s with stretch ribbed trims.",
    },
    fit: {
      id: "Regular fit dengan bukaan lengan pas.",
      en: "Regular fit with neatly tapered arm openings.",
    },
    careInstructions: {
      id: "Cuci mesin dingin. Hindari pengering putar panas tinggi.",
      en: "Machine wash cold. Avoid high-heat tumble dry.",
    },
    highlights: [
      { id: "Aksen rib kontras bernuansa tenang", en: "Subdued tonal ringer collar and cuff accents" },
      { id: "Siluet vintage modern yang terkurasi", en: "Curated modern vintage silhouette" },
      { id: "Kain katun lembut dengan kenyamanan sejuk", en: "Lightweight, soft cotton hand-feel" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: true, // Collection 03
    createdAt: "2026-03-01T08:00:00Z",
    relatedProductIds: ["TS-08", "PN-04", "OW-04", "AC-03"],
  },
  {
    id: "TS-08",
    sku: "FKO-TS-08",
    slug: "fko-oversized-t-shirt-ts-08",
    name: "FKO Oversized T-Shirt (TS-08)",
    categoryId: "t-shirts",
    collectionId: "collection-03",
    price: 189000,
    shortDescription: {
      id: "Kaos oversized lapang dengan drop shoulder dramatis untuk tampilan santai.",
      en: "A spacious oversized tee cut with dramatic drop shoulders for effortless ease.",
    },
    description: {
      id: "Dirancang untuk memberikan kebebasan gerak mutlak dan ekspresi kasual modern. Potongan dada ekstra lapang dipadukan dengan kelim bawah yang jatuh anggun.",
      en: "Designed for total freedom of motion and contemporary casual expression. Generously widened chest proportions paired with an effortless drop-shoulder contour.",
    },
    colors: [
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
      { id: "sand", label: { id: "Sand", en: "Sand" }, hex: "#D6CFC7" },
      { id: "black", label: { id: "Hitam", en: "Black" }, hex: "#080808" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Organik Combed (210 gsm).",
      en: "100% Combed Organic Cotton (210 gsm).",
    },
    fit: {
      id: "Oversized fit lapang, disarankan ukuran normal.",
      en: "Spacious oversized cut; true to size intended.",
    },
    careInstructions: {
      id: "Cuci air dingin dengan putaran lembut. Jemur gantung.",
      en: "Gentle cold wash. Hang dry to maintain length.",
    },
    highlights: [
      { id: "Drop shoulder dramatis dan modern", en: "Dramatic drop-shoulder cut" },
      { id: "Katun organik 210 gsm berkarakter padat", en: "Dense 210 gsm organic cotton" },
      { id: "Garis leher kokoh yang tidak mudah melar", en: "Firm collar retaining shape through repeat wear" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: true, // Collection 03
    createdAt: "2026-03-05T08:00:00Z",
    relatedProductIds: ["TS-07", "PN-05", "OW-04", "AC-04"],
  },

  // ==========================================
  // SHIRTS (5)
  // ==========================================
  {
    id: "SH-01",
    sku: "FKO-SH-01",
    slug: "fko-oxford-shirt-sh-01",
    name: "FKO Oxford Shirt (SH-01)",
    categoryId: "shirts",
    collectionId: "collection-01",
    price: 289000,
    shortDescription: {
      id: "Kemeja oxford tenun klasik dengan kerah button-down dan potongan terstruktur.",
      en: "A classic woven oxford cotton shirt featuring a button-down collar and tailored drape.",
    },
    description: {
      id: "Kemeja oxford abadi yang menjembatani gaya kasual dan formal. Menggunakan tenunan oxford cloth bertekstur butir halus yang semakin lembut seiring pemakaian. Dilengkapi kerah button-down kokoh dan jahitan kelim melengkung rapi.",
      en: "A perennial wardrobe fixture bridging tailored elegance and everyday utility. Woven from durable pinpoint oxford cotton that softens naturally over time. Finished with a rolled button-down collar and curved hem.",
    },
    colors: [
      { id: "sky-blue", label: { id: "Sky Blue", en: "Sky Blue" }, hex: "#B8C9D9" },
      { id: "white", label: { id: "Putih", en: "White" }, hex: "#FFFFFF" },
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Oxford Tenun Kasar Halus (160 gsm).",
      en: "100% Woven Oxford Cotton (160 gsm).",
    },
    fit: {
      id: "Regular tailored fit, pas di bahu dengan kelonggaran dada alami.",
      en: "Regular tailored fit with natural chest drape.",
    },
    careInstructions: {
      id: "Cuci mesin air dingin. Setrika uap suhu sedang saat masih sedikit lembap.",
      en: "Machine wash cold. Steam iron on medium setting while slightly damp.",
    },
    highlights: [
      { id: "Tenunan oxford tahan kusut alami", en: "Textured oxford weave with natural crease resistance" },
      { id: "Kancing mutiara sintetis matte tahan retak", en: "Durable matte pearlized button closures" },
      { id: "Plaket belakang box-pleat untuk gerak bahu leluasa", en: "Back box pleat for unrestricted shoulder movement" },
    ],
    sizeGuideId: "tops",
    isFeatured: true,
    isNew: false,
    createdAt: "2026-01-22T08:00:00Z",
    relatedProductIds: ["PN-01", "OW-01", "TS-03", "AC-01"],
  },
  {
    id: "SH-02",
    sku: "FKO-SH-02",
    slug: "fko-camp-collar-shirt-sh-02",
    name: "FKO Camp Collar Shirt (SH-02)",
    categoryId: "shirts",
    collectionId: "collection-01",
    price: 269000,
    shortDescription: {
      id: "Kemeja lengan pendek berkerah terbuka ala retro dengan potongan lapang.",
      en: "A short-sleeve camp collar shirt crafted with a breezy relaxed silhouette.",
    },
    description: {
      id: "Dirancang untuk suasana santai dan cuaca tropis hangat. Garis leher camp collar terbuka memberi kesan effortless yang dipadukan dengan kelim bawah lurus datar.",
      en: "Tailored for warm tropical days and relaxed social gatherings. The open Cuban camp collar provides an effortless aesthetic paired with a modern straight flat hem.",
    },
    colors: [
      { id: "olive", label: { id: "Olive", en: "Olive" }, hex: "#4B5320" },
      { id: "off-white", label: { id: "Off White", en: "Off White" }, hex: "#F5F5F5" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "Campuran 70% Tencel Lyocell, 30% Katun (140 gsm).",
      en: "70% Tencel Lyocell, 30% Cotton blend (140 gsm).",
    },
    fit: {
      id: "Relaxed fit dengan torso sedikit melebar.",
      en: "Relaxed fit with a slightly widened torso.",
    },
    careInstructions: {
      id: "Cuci tangan atau siklus lembut mesin. Jangan gunakan pengering putar.",
      en: "Hand wash cold or gentle machine cycle. Do not tumble dry.",
    },
    highlights: [
      { id: "Bahan Tencel sejuk dan jatuh lembut", en: "Breathable Tencel blend with fluid drape" },
      { id: "Kerah camp collar retro modern", en: "Understated open camp collar" },
      { id: "Kelim lurus cocok dipakai tanpa dimasukkan", en: "Straight flat hem ideal for untucked wear" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: false,
    createdAt: "2026-01-25T08:00:00Z",
    relatedProductIds: ["PN-02", "TS-01", "AC-01", "SH-01"],
  },
  {
    id: "SH-03",
    sku: "FKO-SH-03",
    slug: "fko-poplin-shirt-sh-03",
    name: "FKO Poplin Shirt (SH-03)",
    categoryId: "shirts",
    collectionId: "collection-02",
    price: 259000,
    shortDescription: {
      id: "Kemeja katun poplin halus berbobot ringan dengan sentuhan akhir bersih.",
      en: "A crisp lightweight cotton poplin shirt tailored with a clean finish.",
    },
    description: {
      id: "Kemeja berkarakter halus dan tegas dari kain katun poplin kerapatan tinggi. Tampil sangat rapi untuk aktivitas harian, mudah dipadukan dengan celana chino maupun luaran jaket kasual.",
      en: "Crafted from fine high-density cotton poplin, this shirt offers a crisp hand-feel that stays neat from morning meetings to evening leisure.",
    },
    colors: [
      { id: "white", label: { id: "Putih", en: "White" }, hex: "#FFFFFF" },
      { id: "cool-grey", label: { id: "Cool Grey", en: "Cool Grey" }, hex: "#A3A3A3" },
      { id: "black", label: { id: "Hitam", en: "Black" }, hex: "#080808" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Poplin Sisir (130 gsm).",
      en: "100% Combed Cotton Poplin (130 gsm).",
    },
    fit: {
      id: "Regular clean fit.",
      en: "Regular clean fit.",
    },
    careInstructions: {
      id: "Cuci mesin dingin. Setrika hangat untuk hasil permukaan yang licin.",
      en: "Machine wash cold. Warm iron for a crisp finish.",
    },
    highlights: [
      { id: "Tenunan poplin rapat dan halus", en: "High-density weave with silky smooth touch" },
      { id: "Garis kancing tertutup minimalis", en: "Minimal French front placket" },
      { id: "Bobot ringan dan nyaman digunakan berjam-jam", en: "Featherlight 130 gsm breathable comfort" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: false,
    createdAt: "2026-02-12T08:00:00Z",
    relatedProductIds: ["PN-03", "OW-02", "TS-04", "AC-02"],
  },
  {
    id: "SH-04",
    sku: "FKO-SH-04",
    slug: "fko-flannel-shirt-sh-04",
    name: "FKO Flannel Shirt (SH-04)",
    categoryId: "shirts",
    collectionId: "collection-02",
    price: 309000,
    shortDescription: {
      id: "Kemeja flanel katun brushed hangat dengan motif kotak-kotak mikro monokrom.",
      en: "A brushed warm cotton flannel shirt finished with micro-tonal monochrome grid checks.",
    },
    description: {
      id: "Kemeja bertekstur lembut dengan permukaan disikat (brushed) ganda untuk kenyamanan dan kehangatan ekstra. Motif kotak monokrom netral menghindari kesan mencolok, menjaga estetika minimalis FKO.",
      en: "Features a double-brushed cotton surface for superior softness and thermal insulation. The understated monochrome grid avoids visual noise, staying true to FKO's restrained aesthetic.",
    },
    colors: [
      { id: "charcoal-plaid", label: { id: "Charcoal Grid", en: "Charcoal Grid" }, hex: "#2A2A2A" },
      { id: "grey-plaid", label: { id: "Grey Plaid", en: "Grey Plaid" }, hex: "#6E6E6E" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Flannel Brushed Ganda (220 gsm).",
      en: "100% Double-Brushed Cotton Flannel (220 gsm).",
    },
    fit: {
      id: "Relaxed fit, cocok dikenakan sebagai kemeja atau overshirt ringan.",
      en: "Relaxed fit, versatile as an overshirt or standalone top.",
    },
    careInstructions: {
      id: "Cuci dengan air dingin dan siklus lembut. Keringkan di udara terbuka.",
      en: "Gentle cold cycle. Air dry to preserve brushed fleece texture.",
    },
    highlights: [
      { id: "Permukaan kain brushed sangat lembut dan nyaman", en: "Double-brushed hand for comforting warmth" },
      { id: "Motif mikro kotak tonal elegan", en: "Restrained tonal micro-plaid patterning" },
      { id: "Konstruksi jahitan ganda di titik renggang", en: "Bar-tacked stress points for durability" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: false,
    createdAt: "2026-02-18T08:00:00Z",
    relatedProductIds: ["TS-05", "PN-03", "OW-03", "AC-02"],
  },
  {
    id: "SH-05",
    sku: "FKO-SH-05",
    slug: "fko-short-sleeve-shirt-sh-05",
    name: "FKO Short-Sleeve Shirt (SH-05)",
    categoryId: "shirts",
    collectionId: "collection-03",
    price: 249000,
    shortDescription: {
      id: "Kemeja lengan pendek minimalis dengan kerah standar dan saku samping tersembunyi.",
      en: "A minimalist short-sleeve shirt tailored with hidden in-seam side pockets.",
    },
    description: {
      id: "Menampilkan desain fungsional perkotaan tanpa ornamen berlebih. Dilengkapi saku samping tersembunyi untuk menyimpan barang kecil tanpa merusak garis visual siluet pakaian.",
      en: "Embodying minimalist utility with clean concealed side pockets. Delivers refined practicality without disrupting the clean silhouette lines.",
    },
    colors: [
      { id: "black", label: { id: "Hitam", en: "Black" }, hex: "#080808" },
      { id: "sand", label: { id: "Sand", en: "Sand" }, hex: "#D6CFC7" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "65% Katun, 35% Poliester Daur Ulang (150 gsm).",
      en: "65% Cotton, 35% Recycled Polyester (150 gsm).",
    },
    fit: {
      id: "Relaxed regular fit.",
      en: "Relaxed regular fit.",
    },
    careInstructions: {
      id: "Cuci mesin dingin. Keringkan putar kecepatan rendah.",
      en: "Machine wash cold. Tumble dry low.",
    },
    highlights: [
      { id: "Saku tersembunyi pada kelim samping", en: "Concealed in-seam side storage pockets" },
      { id: "Kain cepat kering dan mudah dirawat", en: "Quick-drying easy-care technical blend" },
      { id: "Garis leher tegas dan rapi", en: "Crisp architectural collar structure" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: true, // Collection 03
    createdAt: "2026-03-02T08:00:00Z",
    relatedProductIds: ["TS-07", "PN-04", "OW-04", "AC-03"],
  },

  // ==========================================
  // HOODIES & SWEATSHIRTS (4)
  // ==========================================
  {
    id: "HD-01",
    sku: "FKO-HD-01",
    slug: "fko-pullover-hoodie-hd-01",
    name: "FKO Pullover Hoodie (HD-01)",
    categoryId: "hoodies-sweatshirts",
    collectionId: "collection-01",
    price: 399000,
    shortDescription: {
      id: "Hoodie pullover katun fleece tebal dengan tudung berpanel ganda tanpa tali.",
      en: "A heavyweight cotton fleece pullover hoodie with a clean double-layered hood.",
    },
    description: {
      id: "Hoodie esensial berbobot substansial 360 gsm. Menghilangkan tali serut untuk tampilan bersih dan minimalis. Tudung berkontur dua lapis tegak sempurna, dipadukan saku kangguru berprofil rendah.",
      en: "A substantial 360 gsm heavyweight fleece hoodie. Omitting drawstrings for a streamlined, modern look. Features a structured double-layer hood and low-profile kangaroo pouch.",
    },
    colors: [
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
      { id: "off-white", label: { id: "Off White", en: "Off White" }, hex: "#F5F5F5" },
      { id: "heather-grey", label: { id: "Heather Grey", en: "Heather Grey" }, hex: "#B8B8B8" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun French Terry Berat (360 gsm).",
      en: "100% Heavy French Terry Cotton (360 gsm).",
    },
    fit: {
      id: "Relaxed fit dengan bahu turun dan kelim rajutan kencang.",
      en: "Relaxed drop-shoulder fit with snug ribbed cuffs and waist.",
    },
    careInstructions: {
      id: "Cuci dingin terbalik. Jemur mendatar untuk mencegah melar.",
      en: "Machine wash cold inside out. Flat dry to prevent stretching.",
    },
    highlights: [
      { id: "Tudung double-layer berdiri kokoh tanpa tali", en: "Clean drawstring-free double-layered hood" },
      { id: "Katun French Terry 360 gsm sangat hangat dan tahan lama", en: "Dense 360 gsm thermal French terry cotton" },
      { id: "Saku kangguru diperkuat jahitan bartack", en: "Bartack-reinforced seamless kangaroo pocket" },
    ],
    sizeGuideId: "tops",
    isFeatured: true,
    isNew: false,
    createdAt: "2026-01-26T08:00:00Z",
    relatedProductIds: ["TS-01", "PN-01", "OW-01", "AC-01"],
  },
  {
    id: "HD-02",
    sku: "FKO-HD-02",
    slug: "fko-crewneck-sweatshirt-hd-02",
    name: "FKO Crewneck Sweatshirt (HD-02)",
    categoryId: "hoodies-sweatshirts",
    collectionId: "collection-02",
    price: 339000,
    shortDescription: {
      id: "Sweatshirt leher bulat klasik dengan rajutan rib elastis di kerah, manset, dan pinggang.",
      en: "A classic crewneck sweatshirt tailored with durable ribbed trim at neck, cuffs, and hem.",
    },
    description: {
      id: "Pilihan santai yang cocok untuk cuaca sejuk atau ruangan ber-AC. Menggunakan katun berbobot 320 gsm dengan interior terry loop lembut yang menyerap keringat dengan baik.",
      en: "Versatile casual layering engineered from 320 gsm unbrushed looped cotton. Provides breathable thermal insulation and effortless daily comfort.",
    },
    colors: [
      { id: "black", label: { id: "Hitam", en: "Black" }, hex: "#080808" },
      { id: "cool-grey", label: { id: "Cool Grey", en: "Cool Grey" }, hex: "#A3A3A3" },
      { id: "olive", label: { id: "Olive", en: "Olive" }, hex: "#4B5320" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Loopback Terry (320 gsm).",
      en: "100% Loopback Terry Cotton (320 gsm).",
    },
    fit: {
      id: "Regular relaxed fit.",
      en: "Regular relaxed fit.",
    },
    careInstructions: {
      id: "Cuci dengan air dingin, hindari pemutih klorin.",
      en: "Machine wash cold with mild detergent, avoid chlorine bleach.",
    },
    highlights: [
      { id: "Interior loopback sejuk dan nyaman di kulit", en: "Unbrushed loopback cotton interior" },
      { id: "Jahitan flatlock kokoh tanpa gesekan", en: "Flatlock seam construction to eliminate chafing" },
      { id: "Siluet serbaguna mudah dipadukan", en: "Understated profile for clean daily rotation" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: false,
    createdAt: "2026-02-15T08:00:00Z",
    relatedProductIds: ["TS-04", "PN-03", "OW-02", "AC-02"],
  },
  {
    id: "HD-03",
    sku: "FKO-HD-03",
    slug: "fko-zip-hoodie-hd-03",
    name: "FKO Zip Hoodie (HD-03)",
    categoryId: "hoodies-sweatshirts",
    collectionId: "collection-03",
    price: 449000,
    shortDescription: {
      id: "Hoodie ritsleting penuh dengan ritsleting logam dua arah beraksen matte.",
      en: "A full-zip hoodie equipped with a sleek two-way matte metal front zipper.",
    },
    description: {
      id: "Mengutamakan kepraktisan dan adaptabilitas gaya. Ritsleting dua arah memungkinkan pengaturan ventilasi dan siluet saat duduk maupun beraktivitas.",
      en: "Prioritizing ergonomic versatility and effortless styling. The two-way front zipper allows modular ventilation and relaxed seated posture.",
    },
    colors: [
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
      { id: "off-white", label: { id: "Off White", en: "Off White" }, hex: "#F5F5F5" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Heavy Fleece (380 gsm) dengan zipper logam YKK.",
      en: "100% Heavy Fleece Cotton (380 gsm) with two-way YKK hardware.",
    },
    fit: {
      id: "Relaxed tailored fit.",
      en: "Relaxed tailored fit.",
    },
    careInstructions: {
      id: "Tutup ritsleting sebelum dicuci. Cuci air dingin siklus lembut.",
      en: "Zip up fully before washing. Cold wash on gentle cycle.",
    },
    highlights: [
      { id: "Ritsleting dua arah praktis dan elegan", en: "Two-way full zipper for dynamic styling" },
      { id: "Bahan 380 gsm substansial dan hangat", en: "Heavy 380 gsm insulation fleece" },
      { id: "Saku belah depan dengan keliman kuat", en: "Twin front split pockets with reinforced edges" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: true, // Collection 03
    createdAt: "2026-03-03T08:00:00Z",
    relatedProductIds: ["TS-07", "PN-04", "OW-04", "AC-03"],
  },
  {
    id: "HD-04",
    sku: "FKO-HD-04",
    slug: "fko-quarter-zip-sweatshirt-hd-04",
    name: "FKO Quarter-Zip Sweatshirt (HD-04)",
    categoryId: "hoodies-sweatshirts",
    collectionId: "collection-03",
    price: 369000,
    shortDescription: {
      id: "Sweatshirt kerah tinggi dengan ritsleting seperempat dan garis jahitan drop shoulder.",
      en: "A stand-collar quarter-zip sweatshirt featuring subtle drop shoulders.",
    },
    description: {
      id: "Perpaduan kehangatan sporty dan kerapian kerah tinggi. Ritsleting seperempat memudahkan pemakaian dan memberikan aksen visual bersih pada garis dada.",
      en: "A harmonious balance of athletic warmth and elevated composure. The stand collar with quarter-zip closure provides clean framing for any collared or crewneck base.",
    },
    colors: [
      { id: "dark-navy", label: { id: "Dark Navy", en: "Dark Navy" }, hex: "#1E2530" },
      { id: "cool-grey", label: { id: "Cool Grey", en: "Cool Grey" }, hex: "#A3A3A3" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun French Terry (340 gsm).",
      en: "100% French Terry Cotton (340 gsm).",
    },
    fit: {
      id: "Boxy relaxed fit.",
      en: "Boxy relaxed fit.",
    },
    careInstructions: {
      id: "Cuci mesin air dingin, jemur gantung.",
      en: "Machine wash cold, hang dry.",
    },
    highlights: [
      { id: "Kerah tinggi protektif dan berkarakter", en: "Stand-up funnel collar" },
      { id: "Ritsleting tersembunyi yang mulus", en: "Concealed quarter-zip closure" },
      { id: "Interior terry lembut dan bersirkulasi baik", en: "Breathable soft interior terry" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: true, // Collection 03
    createdAt: "2026-03-04T08:00:00Z",
    relatedProductIds: ["TS-08", "PN-05", "OW-04", "AC-04"],
  },

  // ==========================================
  // PANTS (5)
  // ==========================================
  {
    id: "PN-01",
    sku: "FKO-PN-01",
    slug: "fko-straight-leg-pants-pn-01",
    name: "FKO Straight-Leg Pants (PN-01)",
    categoryId: "pants",
    collectionId: "collection-01",
    price: 299000,
    shortDescription: {
      id: "Celana panjang potongan lurus dari kain katun twill kokoh dengan saku samping dalam.",
      en: "Straight-leg trousers crafted from durable cotton twill with deep front slash pockets.",
    },
    description: {
      id: "Siluet celana panjang definitif FKO. Potongan lurus dari pinggul ke pergelangan kaki memberikan proporsi tubuh yang tinggi dan rapi. Dibuat dari kain twill katun padat yang kuat untuk aktivitas urban sehari-hari.",
      en: "The definitive straight-leg trouser by FKO. Cut straight from hip to hem to create elongated proportions. Woven from durable cotton twill engineered for daily city commutes.",
    },
    colors: [
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
      { id: "khaki", label: { id: "Khaki", en: "Khaki" }, hex: "#C3B091" },
      { id: "black", label: { id: "Hitam", en: "Black" }, hex: "#080808" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Twill Berat Sedang (260 gsm).",
      en: "100% Cotton Mid-Weight Twill (260 gsm).",
    },
    fit: {
      id: "Straight leg reguler, lingkar paha leluasa dan bukaan kaki 18 inci.",
      en: "Regular straight leg with comfortable thigh room and clean 18-inch leg opening.",
    },
    careInstructions: {
      id: "Cuci mesin dingin, cuci dengan warna serupa, setrika suhu sedang.",
      en: "Machine wash cold with like colors, medium iron.",
    },
    highlights: [
      { id: "Siluet lurus bersih dan proporsional", en: "Timeless straight-leg silhouette" },
      { id: "Bahan twill tahan gesek dan tidak mudah kusut", en: "Abrasion-resistant 260 gsm cotton twill" },
      { id: "Saku belakang paspoil ganda dengan kancing tersembunyi", en: "Double-welt rear pockets with hidden button fastenings" },
    ],
    sizeGuideId: "pants",
    isFeatured: true,
    isNew: false,
    createdAt: "2026-01-24T08:00:00Z",
    relatedProductIds: ["TS-01", "SH-01", "OW-01", "AC-01"],
  },
  {
    id: "PN-02",
    sku: "FKO-PN-02",
    slug: "fko-relaxed-chino-pn-02",
    name: "FKO Relaxed Chino (PN-02)",
    categoryId: "pants",
    collectionId: "collection-01",
    price: 279000,
    shortDescription: {
      id: "Celana chino santai dengan sedikit runcing halus di pergelangan kaki.",
      en: "Relaxed chino trousers tailored with a gentle taper toward the ankle.",
    },
    description: {
      id: "Kenyamanan celana santai berpadu dengan kerapian chino modern. Menggunakan kain katun stretch mikro yang elastis halus untuk memudahkan mobilitas berjalan dan duduk lama.",
      en: "Casual relaxed comfort meets modern chino neatness. Formulated with micro-stretch cotton for effortless range of motion when walking or sitting for extended periods.",
    },
    colors: [
      { id: "olive", label: { id: "Olive", en: "Olive" }, hex: "#4B5320" },
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
      { id: "beige", label: { id: "Beige", en: "Beige" }, hex: "#E1D5C1" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "98% Katun, 2% Elastane Chino Twill (240 gsm).",
      en: "98% Cotton, 2% Elastane Chino Twill (240 gsm).",
    },
    fit: {
      id: "Relaxed tapered fit, rileks di paha dan meramping halus di betis.",
      en: "Relaxed tapered fit, roomy at thigh with subtle calf taper.",
    },
    careInstructions: {
      id: "Cuci terbalik dengan air dingin. Jangan gunakan pengering putar suhu tinggi.",
      en: "Wash inside out cold. Avoid high-heat tumble drying.",
    },
    highlights: [
      { id: "Elastisitas 2% elastane untuk gerak fleksibel", en: "Comfortable 2% elastane flex" },
      { id: "Ban pinggang dalam dilapisi kain katun lembut", en: "Lined inner waistband prevents irritation" },
      { id: "Saku depan miring praktis untuk smartphone", en: "Ergonomic slash pockets fitting modern smartphones" },
    ],
    sizeGuideId: "pants",
    isFeatured: false,
    isNew: false,
    createdAt: "2026-01-27T08:00:00Z",
    relatedProductIds: ["TS-02", "SH-02", "HD-01", "AC-01"],
  },
  {
    id: "PN-03",
    sku: "FKO-PN-03",
    slug: "fko-cargo-pants-pn-03",
    name: "FKO Cargo Pants (PN-03)",
    categoryId: "pants",
    collectionId: "collection-02",
    price: 339000,
    shortDescription: {
      id: "Celana kargo utilitarian minimalis dengan saku kargo flat berprofil ramping.",
      en: "Minimalist utilitarian cargo pants finished with sleek low-profile flat cargo pockets.",
    },
    description: {
      id: "Meredefinisikan celana kargo tanpa volume berlebih. Saku kargo dibuat menyatu rata dengan sisi celana untuk mempertahankan garis tubuh yang ramping namun tetap menyediakan kapasitas utilitas tinggi.",
      en: "Redefining tactical utility without clumsy bulk. Flat-profile bellows pockets integrate seamlessly along the thighs, preserving sleek lines while retaining spacious utility.",
    },
    colors: [
      { id: "black", label: { id: "Hitam", en: "Black" }, hex: "#080808" },
      { id: "dark-grey", label: { id: "Dark Grey", en: "Dark Grey" }, hex: "#525252" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Ripstop Tahan Robek (250 gsm).",
      en: "100% Heavy Ripstop Cotton (250 gsm).",
    },
    fit: {
      id: "Relaxed utilitarian fit dengan lutut berartikulasi.",
      en: "Relaxed utilitarian fit with articulated knee darts.",
    },
    careInstructions: {
      id: "Cuci mesin dingin, jemur di tempat teduh.",
      en: "Machine wash cold, line dry in shade.",
    },
    highlights: [
      { id: "Kain katun ripstop kotak mikro tahan sobek", en: "Durable micro-grid ripstop construction" },
      { id: "Saku kargo profil datar berpenutup snap tersembunyi", en: "Flush cargo pockets with concealed snaps" },
      { id: "Jahitan lutut berlipat untuk kebebasan menekuk", en: "Articulated knee darts for unrestricted bending" },
    ],
    sizeGuideId: "pants",
    isFeatured: false,
    isNew: false,
    createdAt: "2026-02-16T08:00:00Z",
    relatedProductIds: ["TS-04", "SH-04", "OW-03", "AC-02"],
  },
  {
    id: "PN-04",
    sku: "FKO-PN-04",
    slug: "fko-tapered-trousers-pn-04",
    name: "FKO Tapered Trousers (PN-04)",
    categoryId: "pants",
    collectionId: "collection-03",
    price: 319000,
    shortDescription: {
      id: "Celana panjang berlipit tunggal modern dengan potongan meruncing elegan.",
      en: "Contemporary single-pleated trousers tailored with an elegant tapered ankle.",
    },
    description: {
      id: "Celana formal-kasual modern dengan lipit depan tunggal yang memberi kelonggaran alami di paha. Jatuhan kain yang rapi menjadikannya pasangan ideal untuk kemeja pendek maupun sweater rajut.",
      en: "Modern casual-tailored trousers featuring a single forward pleat for relaxed ease through the seat and thighs. Delivers an impeccably clean silhouette suitable for day or night.",
    },
    colors: [
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
      { id: "cool-grey", label: { id: "Cool Grey", en: "Cool Grey" }, hex: "#A3A3A3" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "65% Poliester, 35% Rayon Viscose (230 gsm).",
      en: "65% Polyester, 35% Rayon Viscose (230 gsm).",
    },
    fit: {
      id: "Tapered fit berlipit tunggal.",
      en: "Single-pleat tapered fit.",
    },
    careInstructions: {
      id: "Cuci tangan air dingin atau dry clean lembut. Setrika bersuhu rendah.",
      en: "Gentle cold hand wash or dry clean. Low iron with pressing cloth.",
    },
    highlights: [
      { id: "Lipit depan tunggal klasik yang modis", en: "Forward single pleat tailoring" },
      { id: "Kain jatuh anggun dan tahan kusut seharian", en: "Fluid crease-resistant rayon blend" },
      { id: "Kelim bawah terlipat presisi", en: "Blind-stitched clean hem finish" },
    ],
    sizeGuideId: "pants",
    isFeatured: false,
    isNew: true, // Collection 03
    createdAt: "2026-03-02T08:00:00Z",
    relatedProductIds: ["TS-07", "SH-05", "OW-04", "AC-03"],
  },
  {
    id: "PN-05",
    sku: "FKO-PN-05",
    slug: "fko-easy-shorts-pn-05",
    name: "FKO Easy Shorts (PN-05)",
    categoryId: "pants",
    collectionId: "collection-03",
    price: 259000,
    shortDescription: {
      id: "Celana pendek santai berpinggang elastis dengan tali serut dalam dan inseam 7 inci.",
      en: "Casual easy shorts with an elasticated drawstring waistband and a 7-inch inseam.",
    },
    description: {
      id: "Celana pendek esensial untuk iklim hangat. Dilengkapi pinggang elastis berkaret halus dengan tali serut internal agar tampilan luar tetap rapi tanpa simpul menjuntai.",
      en: "The definitive warm-weather short. Equipped with an elasticated waistband and internal drawcord to maintain a clean exterior profile while ensuring custom fit.",
    },
    colors: [
      { id: "black", label: { id: "Hitam", en: "Black" }, hex: "#080808" },
      { id: "sand", label: { id: "Sand", en: "Sand" }, hex: "#D6CFC7" },
      { id: "olive", label: { id: "Olive", en: "Olive" }, hex: "#4B5320" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Poplin Ringan (170 gsm).",
      en: "100% Lightweight Cotton Poplin (170 gsm).",
    },
    fit: {
      id: "Relaxed fit di atas lutut (inseam 7 inci).",
      en: "Relaxed above-knee fit (7-inch inseam).",
    },
    careInstructions: {
      id: "Cuci mesin air dingin, jemur di tempat teduh.",
      en: "Machine wash cold, line dry in shade.",
    },
    highlights: [
      { id: "Pinggang elastis nyaman dengan tali internal", en: "Elastic waistband with hidden internal drawstring" },
      { id: "Panjang 7 inci proporsional di atas lutut", en: "Modern 7-inch inseam hitting neatly above the knee" },
      { id: "Saku belakang fungsional berresleting tersembunyi", en: "Secure rear zippered pocket for essentials" },
    ],
    sizeGuideId: "pants",
    isFeatured: false,
    isNew: true, // Collection 03
    createdAt: "2026-03-03T08:00:00Z",
    relatedProductIds: ["TS-08", "SH-05", "OW-04", "AC-04"],
  },

  // ==========================================
  // OUTERWEAR (4)
  // ==========================================
  {
    id: "OW-01",
    sku: "FKO-OW-01",
    slug: "fko-coach-jacket-ow-01",
    name: "FKO Coach Jacket (OW-01)",
    categoryId: "outerwear",
    collectionId: "collection-01",
    price: 429000,
    shortDescription: {
      id: "Jaket coach kasual berkancing snap logam matte dengan kerah lipat tajam.",
      en: "A casual coach jacket equipped with matte tonal snap buttons and a crisp fold collar.",
    },
    description: {
      id: "Siluet outerwear kasual terpopuler dengan sentuhan tailoring minimalis. Terbuat dari nilon matte tahan cipratan air ringan dengan lapisan furing katun yang nyaman langsung di kulit.",
      en: "The quintessential casual jacket reinterpreted with minimal tailoring. Made from water-resistant matte nylon shell with a breathable cotton lining against the body.",
    },
    colors: [
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
      { id: "olive", label: { id: "Olive", en: "Olive" }, hex: "#4B5320" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "Luar: 100% Nilon Taslan DWR; Lapisan: 100% Katun.",
      en: "Shell: 100% Taslan Nylon DWR; Lining: 100% Cotton jersey.",
    },
    fit: {
      id: "Relaxed layering fit dengan tali serut kelim bawah.",
      en: "Relaxed layering fit with adjustable hem drawcord.",
    },
    careInstructions: {
      id: "Cuci tangan air dingin, jangan gunakan pelembut pakaian.",
      en: "Hand wash cold, do not use fabric softener to preserve DWR coating.",
    },
    highlights: [
      { id: "Lapisan DWR tahan percikan air ringan", en: "Water-repellent DWR matte shell" },
      { id: "Kancing tekan logam bernuansa matte senada", en: "Tonal matte snap closures" },
      { id: "Tali serut kelim bawah untuk variasi siluet", en: "Adjustable bottom drawcord for silhouette variation" },
    ],
    sizeGuideId: "tops",
    isFeatured: true,
    isNew: false,
    createdAt: "2026-01-28T08:00:00Z",
    relatedProductIds: ["TS-01", "HD-01", "PN-01", "AC-01"],
  },
  {
    id: "OW-02",
    sku: "FKO-OW-02",
    slug: "fko-harrington-jacket-ow-02",
    name: "FKO Harrington Jacket (OW-02)",
    categoryId: "outerwear",
    collectionId: "collection-02",
    price: 499000,
    shortDescription: {
      id: "Jaket harrington kerah berdiri berkancing ganda dengan manset dan kelim rib elastis.",
      en: "A stand-collar Harrington jacket tailored with double button fastening and ribbed hems.",
    },
    description: {
      id: "Jaket klasik bergaya refined casual dengan kerah mandarin berkancing ganda dan ventilasi payung khas di punggung untuk sirkulasi udara yang optimal.",
      en: "A refined casual staple crafted with a dual-button stand collar and classic umbrella back yoke for ventilation. Lined in lightweight tonal cotton.",
    },
    colors: [
      { id: "black", label: { id: "Hitam", en: "Black" }, hex: "#080808" },
      { id: "sand", label: { id: "Sand", en: "Sand" }, hex: "#D6CFC7" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "60% Katun, 40% Poliester Twill Halus (240 gsm).",
      en: "60% Cotton, 40% Polyester Fine Twill (240 gsm).",
    },
    fit: {
      id: "Regular tailored fit.",
      en: "Regular tailored fit.",
    },
    careInstructions: {
      id: "Cuci mesin dingin siklus halus. Jangan diperas keras.",
      en: "Gentle cold machine wash. Do not wring harshly.",
    },
    highlights: [
      { id: "Kerah tegak berkancing ganda bergaya abadi", en: "Double-button stand collar" },
      { id: "Ventilasi punggung payung untuk sirkulasi", en: "Umbrella back yoke for air flow" },
      { id: "Ritsleting logam halus dengan tarikan khusus", en: "Smooth metal front zip with custom puller" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: false,
    createdAt: "2026-02-18T08:00:00Z",
    relatedProductIds: ["TS-05", "SH-03", "PN-03", "AC-02"],
  },
  {
    id: "OW-03",
    sku: "FKO-OW-03",
    slug: "fko-overshirt-jacket-ow-03",
    name: "FKO Overshirt Jacket (OW-03)",
    categoryId: "outerwear",
    collectionId: "collection-02",
    price: 389000,
    shortDescription: {
      id: "Overshirt katun kanvas tebal berpotongan lurus dengan saku ganda di dada.",
      en: "A structured heavy cotton canvas overshirt tailored with dual chest utility pockets.",
    },
    description: {
      id: "Jaket kemeja serbaguna yang dapat difungsikan sebagai kemeja luaran atau jaket ringan. Terbuat dari katun kanvas padat yang tahan angin dengan jahitan jarum ganda yang tangguh.",
      en: "A versatile workwear-inspired overshirt engineered as an outer layer. Stitched from wind-resistant cotton canvas with heavy-duty double-needle seams.",
    },
    colors: [
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
      { id: "dark-grey", label: { id: "Dark Grey", en: "Dark Grey" }, hex: "#525252" },
      { id: "off-white", label: { id: "Off White", en: "Off White" }, hex: "#F5F5F5" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Kanvas Duck (280 gsm).",
      en: "100% Cotton Duck Canvas (280 gsm).",
    },
    fit: {
      id: "Straight boxy fit.",
      en: "Straight boxy fit.",
    },
    careInstructions: {
      id: "Cuci mesin air dingin, setrika suhu sedang.",
      en: "Machine wash cold, medium iron.",
    },
    highlights: [
      { id: "Kanvas katun 280 gsm kokoh dan awet", en: "Heavy 280 gsm rugged cotton canvas" },
      { id: "Dua saku dada patch besar fungsional", en: "Twin deep patch chest utility pockets" },
      { id: "Sempurna untuk gaya berlapis santai", en: "Effortless casual layering silhouette" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: false,
    createdAt: "2026-02-22T08:00:00Z",
    relatedProductIds: ["TS-06", "SH-04", "PN-03", "AC-02"],
  },
  {
    id: "OW-04",
    sku: "FKO-OW-04",
    slug: "fko-padded-vest-ow-04",
    name: "FKO Padded Vest (OW-04)",
    categoryId: "outerwear",
    collectionId: "collection-03",
    price: 479000,
    shortDescription: {
      id: "Rompi empuk berbobot ringan dengan insulasi termal sintetis dan saku beritsleting.",
      en: "A lightweight padded vest built with thermal synthetic insulation and zip pockets.",
    },
    description: {
      id: "Outerwear tanpa lengan kontemporer yang memberikan kehangatan tubuh inti tanpa membatasi gerak lengan. Desain quilting horizontal lebar memberikan karakter modern yang tenang.",
      en: "Contemporary sleeveless outerwear providing core body warmth while leaving arms completely free. Wide horizontal baffles create an understated architectural profile.",
    },
    colors: [
      { id: "black", label: { id: "Hitam", en: "Black" }, hex: "#080808" },
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "Luar: 100% Nilon Ripstop Mini; Isi: 100% Poliester Termal Sintetis (120 gsm).",
      en: "Shell: 100% Mini-Ripstop Nylon; Fill: 100% Synthetic Down (120 gsm).",
    },
    fit: {
      id: "Regular layering fit.",
      en: "Regular layering fit.",
    },
    careInstructions: {
      id: "Cuci mesin dingin siklus lembut, tepuk-tepuk saat dijemur agar insulasi mengembang rata.",
      en: "Gentle cold cycle. Pat lightly during drying to restore insulation loft.",
    },
    highlights: [
      { id: "Insulasi termal sintetis ringan namun hangat", en: "Featherlight synthetic insulation" },
      { id: "Saku tangan beritsleting tersembunyi", en: "Concealed zipper handwarmer pockets" },
      { id: "Kerah leher berprofil rendah yang nyaman", en: "Comfortable low-profile neck band" },
    ],
    sizeGuideId: "tops",
    isFeatured: false,
    isNew: true, // Collection 03
    createdAt: "2026-03-04T08:00:00Z",
    relatedProductIds: ["TS-08", "HD-03", "PN-04", "AC-03"],
  },

  // ==========================================
  // ACCESSORIES (4)
  // ==========================================
  {
    id: "AC-01",
    sku: "FKO-AC-01",
    slug: "fko-canvas-tote-ac-01",
    name: "FKO Canvas Tote (AC-01)",
    categoryId: "accessories",
    collectionId: "collection-01",
    price: 149000,
    shortDescription: {
      id: "Tas jinjing kanvas katun berat 16oz dengan saku dalam dan pegangan bertulang.",
      en: "A 16oz heavy cotton canvas tote bag featuring an interior slip pocket and reinforced straps.",
    },
    description: {
      id: "Tas jinjing kokoh dengan kompartemen luas untuk laptop hingga 15 inci dan barang harian. Jahitan silang 'X' pada pegangan menjamin ketahanan menahan beban berat.",
      en: "A rugged daily carryall tailored from dense 16oz canvas. Features reinforced box-stitched handles and a dedicated internal slip pocket for quick-access items.",
    },
    colors: [
      { id: "off-white", label: { id: "Off White", en: "Off White" }, hex: "#F5F5F5" },
      { id: "black", label: { id: "Hitam", en: "Black" }, hex: "#080808" },
      { id: "olive", label: { id: "Olive", en: "Olive" }, hex: "#4B5320" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Kanvas Berat 16oz (450 gsm).",
      en: "100% Heavy Cotton Canvas 16oz (450 gsm).",
    },
    fit: {
      id: "One Size (40 cm × 38 cm × 10 cm, panjang tali 60 cm).",
      en: "One Size (40 cm × 38 cm × 10 cm, strap drop 30 cm).",
    },
    careInstructions: {
      id: "Bersihkan noda setempat dengan kain basah. Jangan direndam penuh.",
      en: "Spot clean with damp cloth. Do not soak completely.",
    },
    highlights: [
      { id: "Kanvas katun 16oz berdaya tahan tinggi", en: "Ultra-durable 16oz heavyweight canvas" },
      { id: "Muat laptop hingga 15 inci dengan leluasa", en: "Accommodates up to 15-inch laptops with ease" },
      { id: "Pegangan diperkuat jahitan kotak X", en: "Box-X reinforced handle anchor stitching" },
    ],
    sizeGuideId: "accessories",
    isFeatured: false,
    isNew: false,
    createdAt: "2026-01-29T08:00:00Z",
    relatedProductIds: ["TS-01", "PN-01", "SH-01", "OW-01"],
  },
  {
    id: "AC-02",
    sku: "FKO-AC-02",
    slug: "fko-cap-ac-02",
    name: "FKO Cap (AC-02)",
    categoryId: "accessories",
    collectionId: "collection-02",
    price: 129000,
    shortDescription: {
      id: "Topi baseball 6-panel katun twill washed dengan tali pengatur logam.",
      en: "A washed cotton twill 6-panel cap finished with an adjustable brass slider buckle.",
    },
    description: {
      id: "Topi bermahkota rendah dengan visor melengkung alami. Finishing washed memberikan sentuhan tekstur lembut dan tampilan sedikit usang yang santai sejak hari pertama.",
      en: "A relaxed low-crown six-panel cap with a pre-curved brim. The garment-washed finish delivers soft broken-in comfort from the very first wear.",
    },
    colors: [
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
      { id: "khaki", label: { id: "Khaki", en: "Khaki" }, hex: "#C3B091" },
      { id: "black", label: { id: "Hitam", en: "Black" }, hex: "#080808" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Katun Twill Garment-Washed (240 gsm).",
      en: "100% Garment-Washed Cotton Twill (240 gsm).",
    },
    fit: {
      id: "One Size, dapat disesuaikan (lingkar kepala 56–60 cm).",
      en: "One Size with adjustable strap (56–60 cm circumference).",
    },
    careInstructions: {
      id: "Cuci tangan air dingin secara lembut. Jangan dimasukkan ke mesin pengering.",
      en: "Hand wash cold gently. Do not machine dry.",
    },
    highlights: [
      { id: "Bahan katun washed bernuansa santai", en: "Comfortable garment-washed hand-feel" },
      { id: "Tali gesper logam kuningan tahan karat", en: "Rust-resistant brass slider clasp" },
      { id: "Visor melengkung alami pelindung matahari", en: "Pre-curved brim for optimal sun shade" },
    ],
    sizeGuideId: "accessories",
    isFeatured: false,
    isNew: false,
    createdAt: "2026-02-24T08:00:00Z",
    relatedProductIds: ["TS-04", "SH-04", "PN-03", "OW-03"],
  },
  {
    id: "AC-03",
    sku: "FKO-AC-03",
    slug: "fko-belt-ac-03",
    name: "FKO Belt (AC-03)",
    categoryId: "accessories",
    collectionId: "collection-03",
    price: 179000,
    shortDescription: {
      id: "Ikat pinggang webbing kanvas katun rapat dengan gesper jepit logam matte.",
      en: "A dense cotton canvas webbing belt finished with a matte metal compression buckle.",
    },
    description: {
      id: "Ikat pinggang bergaya militer minimalis dengan lebar 3.5 cm. Mekanisme gesper jepit tanpa lubang memungkinkan penyesuaian ukuran yang sangat presisi sepanjang waktu.",
      en: "A utilitarian military-inspired webbing belt measuring 3.5 cm in width. The hole-less compression buckle mechanism allows infinitely micro-adjustable waist comfort.",
    },
    colors: [
      { id: "black", label: { id: "Hitam", en: "Black" }, hex: "#080808" },
      { id: "charcoal", label: { id: "Charcoal", en: "Charcoal" }, hex: "#171717" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "100% Anyaman Katun Tebal dengan gesper paduan seng matte.",
      en: "100% Heavy Cotton Webbing with matte zinc alloy buckle.",
    },
    fit: {
      id: "Tersedia ukuran S (panjang 100 cm), M (110 cm), L (120 cm).",
      en: "Available in S (100 cm), M (110 cm), and L (120 cm).",
    },
    careInstructions: {
      id: "Lap bersih dengan kain basah.",
      en: "Wipe clean with a damp cloth.",
    },
    highlights: [
      { id: "Gesper jepit tanpa lubang yang presisi", en: "Hole-less infinitely adjustable buckle" },
      { id: "Anyaman katun rapat anti-terpuntir", en: "Tightly woven twist-resistant webbing" },
      { id: "Ujung tali berpelindung logam kokoh", en: "Metal-tipped end preventing fraying" },
    ],
    sizeGuideId: "accessories",
    isFeatured: false,
    isNew: true, // Collection 03
    createdAt: "2026-03-05T08:00:00Z",
    relatedProductIds: ["TS-07", "PN-04", "OW-04", "AC-04"],
  },
  {
    id: "AC-04",
    sku: "FKO-AC-04",
    slug: "fko-socks-set-ac-04",
    name: "FKO Socks Set (AC-04)",
    categoryId: "accessories",
    collectionId: "collection-03",
    price: 99000,
    shortDescription: {
      id: "Set 2 pasang kaus kaki crew katun rajutan rib tebal dengan bantalan telapak empuk.",
      en: "A 2-pack of heavy ribbed cotton crew socks with cushioned footbeds.",
    },
    description: {
      id: "Kaus kaki crew harian yang memberikan kenyamanan maksimal untuk pemakaian sepatu seharian. Dilengkapi rajutan rib elastis yang tidak merosot dan bantalan terry tebal di bagian tumit dan telapak.",
      en: "Everyday crew socks engineered for exceptional cushioning. Features a secure stay-up rib leg construction and plush terry bottom padding under the heel and forefoot.",
    },
    colors: [
      { id: "off-white", label: { id: "Off White / Charcoal Set", en: "Off White / Charcoal Set" }, hex: "#F5F5F5" },
      { id: "black", label: { id: "Black / Grey Set", en: "Black / Grey Set" }, hex: "#080808" },
    ],
    variants: [],
    images: [],
    materials: {
      id: "80% Katun Combed, 18% Poliamida, 2% Elastane.",
      en: "80% Combed Cotton, 18% Polyamide, 2% Elastane.",
    },
    fit: {
      id: "One Size (cocok untuk ukuran sepatu EU 39–44).",
      en: "One Size (fits shoe sizes EU 39–44).",
    },
    careInstructions: {
      id: "Cuci mesin dingin secara terbalik, jemur gantung.",
      en: "Machine wash cold inside out, hang dry.",
    },
    highlights: [
      { id: "Bantalan telapak empuk peredam benturan", en: "Plush terry cushioning underfoot" },
      { id: "Rajutan rib elastis anti-merosot", en: "Stay-up elastic ribbed leg compression" },
      { id: "Paket berisi 2 pasang kombinasi warna senada", en: "2-pack of coordinated muted tones" },
    ],
    sizeGuideId: "accessories",
    isFeatured: false,
    isNew: true, // Collection 03
    createdAt: "2026-03-06T08:00:00Z",
    relatedProductIds: ["TS-08", "PN-05", "OW-04", "AC-03"],
  },
];

// Populate variants & images according to SEED-DATA-PLAN.md specifications
products.forEach((p) => {
  let sizes: string[] = [];

  if (p.id === "TS-03") {
    sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  } else if (["TS-01", "TS-05", "TS-06", "SH-03", "HD-01"].includes(p.id)) {
    sizes = ["S", "M", "L", "XL", "XXL"];
  } else if (p.categoryId === "t-shirts" || p.categoryId === "shirts" || p.categoryId === "hoodies-sweatshirts" || p.categoryId === "outerwear") {
    sizes = ["S", "M", "L", "XL"];
  } else if (p.categoryId === "pants") {
    sizes = ["28", "30", "32", "34", "36"];
  } else if (p.id === "AC-03") {
    // Belt
    sizes = ["S", "M", "L"];
  } else {
    // Accessories one size: AC-01, AC-02, AC-04
    sizes = ["ONE"];
  }

  p.variants = createVariants(p.id, p.sku, p.colors, sizes);
  p.images = createProductImages(p.slug, p.name, p.colors);
});

