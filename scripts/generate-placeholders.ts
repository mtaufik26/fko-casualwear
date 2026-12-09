import fs from "fs";
import path from "path";
import { products } from "../src/data/products";
import { collections } from "../src/data/collections";
import { categories } from "../src/data/categories";

function createSvgPlaceholder(
  width: number,
  height: number,
  title: string,
  subtitle: string,
  badge: string = "FKO PLACEHOLDER"
): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <rect width="100%" height="100%" fill="#F5F5F5"/>
  <rect x="24" y="24" width="${width - 48}" height="${height - 48}" fill="none" stroke="#E5E5E5" stroke-width="2"/>
  <g font-family="system-ui, -apple-system, sans-serif" text-anchor="middle">
    <!-- Brand Wordmark -->
    <text x="${width / 2}" y="${height / 2 - 50}" font-size="28" font-weight="700" letter-spacing="8" fill="#171717">FKO</text>
    
    <!-- Title -->
    <text x="${width / 2}" y="${height / 2}" font-size="18" font-weight="600" fill="#171717">${escapeXml(title)}</text>
    
    <!-- Subtitle -->
    <text x="${width / 2}" y="${height / 2 + 30}" font-size="14" fill="#525252">${escapeXml(subtitle)}</text>
    
    <!-- Badge -->
    <rect x="${width / 2 - 70}" y="${height / 2 + 70}" width="140" height="24" rx="2" fill="#171717"/>
    <text x="${width / 2}" y="${height / 2 + 86}" font-size="10" font-weight="600" letter-spacing="1.5" fill="#FFFFFF">${badge}</text>
  </g>
</svg>`;
}

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case "<": return "&lt;";
      case ">": return "&gt;";
      case "&": return "&amp;";
      case "'": return "&apos;";
      case '"': return "&quot;";
      default: return c;
    }
  });
}

function ensureDirSync(dirPath: string) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

export function runGenerator() {
  const publicDir = path.resolve(process.cwd(), "public");
  const imagesDir = path.join(publicDir, "images");

  console.log("Generating structured placeholders into:", imagesDir);

  // 1. Fallback SVGs
  const fallbackDir = path.join(imagesDir, "fallback");
  ensureDirSync(fallbackDir);
  fs.writeFileSync(
    path.join(fallbackDir, "product-fallback.svg"),
    createSvgPlaceholder(800, 1000, "Product Image", "Visual coming soon", "FALLBACK")
  );
  fs.writeFileSync(
    path.join(fallbackDir, "editorial-fallback.svg"),
    createSvgPlaceholder(1200, 800, "Editorial Visual", "FKO Editorial", "FALLBACK")
  );

  // 2. Categories placeholders
  const categoriesDir = path.join(imagesDir, "categories");
  ensureDirSync(categoriesDir);
  categories.forEach((cat) => {
    const svgContent = createSvgPlaceholder(800, 1000, cat.name.en, "Category Overview");
    // Also save as .svg and .webp (SVG placeholder served)
    fs.writeFileSync(path.join(categoriesDir, `${cat.slug}.svg`), svgContent);
  });

  // 3. Collections & Lookbook placeholders
  collections.forEach((col) => {
    const colDir = path.join(imagesDir, "collections", col.slug);
    ensureDirSync(colDir);
    const coverSvg = createSvgPlaceholder(1200, 800, col.name, col.theme.en, "COLLECTION COVER");
    fs.writeFileSync(path.join(colDir, `${col.edition}-cover.svg`), coverSvg);

    col.lookbookImages.forEach((_, idx) => {
      const lbNum = String(idx + 1).padStart(2, "0");
      const lbSvg = createSvgPlaceholder(800, 1000, `${col.name} Lookbook`, `Editorial Plate ${lbNum}`, "LOOKBOOK");
      fs.writeFileSync(path.join(colDir, `lookbook-${lbNum}.svg`), lbSvg);
    });
  });

  // 4. Products placeholders
  products.forEach((p) => {
    const pDir = path.join(imagesDir, "products", p.slug);
    ensureDirSync(pDir);

    p.colors.forEach((c) => {
      // 01 Studio view (4:5 ratio)
      const studioSvg = createSvgPlaceholder(
        800,
        1000,
        p.name,
        `${c.label.en} — Studio View`,
        "STUDIO 01"
      );
      fs.writeFileSync(path.join(pDir, `${p.slug}-${c.id}-01.svg`), studioSvg);

      // 02 Detail view (4:5 ratio)
      const detailSvg = createSvgPlaceholder(
        800,
        1000,
        p.name,
        `${c.label.en} — Fabric Detail`,
        "DETAIL 02"
      );
      fs.writeFileSync(path.join(pDir, `${p.slug}-${c.id}-02.svg`), detailSvg);
    });
  });

  // 5. Campaign hero
  const campaignDir = path.join(imagesDir, "campaign");
  ensureDirSync(campaignDir);
  fs.writeFileSync(
    path.join(campaignDir, "hero-01.svg"),
    createSvgPlaceholder(1600, 900, "Effortless Casual Refinement", "Collection 03 Campaign", "CAMPAIGN HERO")
  );

  console.log("Structured placeholders generated successfully!");
}

if (require.main === module) {
  runGenerator();
}

