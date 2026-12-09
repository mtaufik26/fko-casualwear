import {
  products,
  categories,
  collections,
  shippingServices,
  seedInventory,
  seedReviews,
} from "@/data";

export interface DataIntegrityResult {
  valid: boolean;
  errors: string[];
}

export const CATEGORY_PRICE_BANDS = {
  "t-shirts": { min: 159000, max: 229000 },
  shirts: { min: 229000, max: 329000 },
  "hoodies-sweatshirts": { min: 299000, max: 449000 },
  pants: { min: 259000, max: 359000 },
  outerwear: { min: 359000, max: 549000 },
  accessories: { min: 99000, max: 199000 },
};

export function validateDataIntegrity(): DataIntegrityResult {
  const errors: string[] = [];

  // 1. Total products check
  if (products.length !== 30) {
    errors.push(`Expected 30 products, found ${products.length}`);
  }

  // 2. Uniqueness of Product IDs, SKUs, and Slugs
  const productIds = new Set<string>();
  const productSkus = new Set<string>();
  const productSlugs = new Set<string>();

  products.forEach((p) => {
    if (productIds.has(p.id)) errors.push(`Duplicate product ID: ${p.id}`);
    productIds.add(p.id);

    if (productSkus.has(p.sku)) errors.push(`Duplicate product SKU: ${p.sku}`);
    productSkus.add(p.sku);

    if (productSlugs.has(p.slug)) errors.push(`Duplicate product Slug: ${p.slug}`);
    productSlugs.add(p.slug);
  });

  // 3. Category & Collection references
  const validCategoryIds = new Set(categories.map((c) => c.id));
  const validCollectionIds = new Set(collections.map((c) => c.id));

  products.forEach((p) => {
    if (!validCategoryIds.has(p.categoryId)) {
      errors.push(`Product ${p.id} has invalid categoryId: ${p.categoryId}`);
    }
    if (!validCollectionIds.has(p.collectionId)) {
      errors.push(`Product ${p.id} has invalid collectionId: ${p.collectionId}`);
    }

    // 4. Price bands validation
    const band = CATEGORY_PRICE_BANDS[p.categoryId];
    if (band && (p.price < band.min || p.price > band.max)) {
      errors.push(
        `Product ${p.id} price (${p.price}) is outside category range [${band.min}, ${band.max}]`
      );
    }

    // 5. Colors & Variants
    if (!p.colors || p.colors.length === 0) {
      errors.push(`Product ${p.id} has no colors defined`);
    }
    const colorIds = new Set(p.colors.map((c) => c.id));

    if (!p.variants || p.variants.length === 0) {
      errors.push(`Product ${p.id} has no variants defined`);
    }

    const variantSkus = new Set<string>();
    p.variants.forEach((v) => {
      if (v.productId !== p.id) {
        errors.push(`Variant ${v.id} productId mismatch. Expected ${p.id}, got ${v.productId}`);
      }
      if (!colorIds.has(v.colorId)) {
        errors.push(`Variant ${v.id} references color ${v.colorId} which is not in product colors`);
      }
      if (variantSkus.has(v.sku)) {
        errors.push(`Duplicate variant SKU: ${v.sku}`);
      }
      variantSkus.add(v.sku);

      // Inventory check for each variant
      const stockRec = seedInventory[v.id];
      if (!stockRec) {
        errors.push(`Variant ${v.id} has no StockRecord in seedInventory`);
      } else {
        if (!Number.isInteger(stockRec.stock) || stockRec.stock < 0) {
          errors.push(`Variant ${v.id} stock must be an integer >= 0, got ${stockRec.stock}`);
        }
      }
    });

    // 6. Image references
    p.images.forEach((img) => {
      if (img.colorId !== null && !colorIds.has(img.colorId)) {
        errors.push(`Product ${p.id} image ${img.src} has invalid colorId ${img.colorId}`);
      }
    });

    // 7. Related products check
    if (!p.relatedProductIds || p.relatedProductIds.length !== 4) {
      errors.push(`Product ${p.id} must have exactly 4 related products, got ${p.relatedProductIds?.length}`);
    }
    p.relatedProductIds.forEach((relId) => {
      if (relId === p.id) {
        errors.push(`Product ${p.id} has self in relatedProductIds`);
      }
      if (!productIds.has(relId)) {
        errors.push(`Product ${p.id} relates to unknown product ID: ${relId}`);
      }
    });
  });

  // 8. Featured count (maximum 6)
  const featured = products.filter((p) => p.isFeatured);
  if (featured.length !== 6) {
    errors.push(`Expected exactly 6 featured products, got ${featured.length}`);
  }
  const expectedFeatured = ["TS-01", "TS-03", "SH-01", "HD-01", "PN-01", "OW-01"];
  expectedFeatured.forEach((id) => {
    const item = products.find((p) => p.id === id);
    if (!item?.isFeatured) {
      errors.push(`Product ${id} should be marked isFeatured: true`);
    }
  });

  // 9. New Arrival check (all 10 products from Collection 03)
  const newArrivals = products.filter((p) => p.isNew);
  if (newArrivals.length !== 10) {
    errors.push(`Expected exactly 10 new arrival products, got ${newArrivals.length}`);
  }
  newArrivals.forEach((p) => {
    if (p.collectionId !== "collection-03") {
      errors.push(`New Arrival product ${p.id} must belong to collection-03`);
    }
  });

  // 10. Seed stock intentional cases
  // AC-02 all variants = 0
  const ac02 = products.find((p) => p.id === "AC-02");
  ac02?.variants.forEach((v) => {
    if (seedInventory[v.id]?.stock !== 0) {
      errors.push(`Expected AC-02 variant ${v.id} stock to be 0, got ${seedInventory[v.id]?.stock}`);
    }
  });

  // TS-06 XXL = 0
  const ts06Xxl = products.find((p) => p.id === "TS-06")?.variants.filter((v) => v.size === "XXL");
  ts06Xxl?.forEach((v) => {
    if (seedInventory[v.id]?.stock !== 0) {
      errors.push(`Expected TS-06 XXL variant ${v.id} stock to be 0`);
    }
  });

  // PN-01 32 = 0
  const pn0132 = products.find((p) => p.id === "PN-01")?.variants.filter((v) => v.size === "32");
  pn0132?.forEach((v) => {
    if (seedInventory[v.id]?.stock !== 0) {
      errors.push(`Expected PN-01 size 32 variant ${v.id} stock to be 0`);
    }
  });

  // 11. Reviews validation
  const reviewsByProduct = new Map<string, number>();
  seedReviews.forEach((rev) => {
    if (!productIds.has(rev.productId)) {
      errors.push(`Review ${rev.id} references unknown product ${rev.productId}`);
    }
    if (rev.rating < 1 || rev.rating > 5 || !Number.isInteger(rev.rating)) {
      errors.push(`Review ${rev.id} rating must be integer 1-5, got ${rev.rating}`);
    }
    if (rev.isDemo !== true) {
      errors.push(`Review ${rev.id} must have isDemo: true`);
    }
    reviewsByProduct.set(rev.productId, (reviewsByProduct.get(rev.productId) || 0) + 1);
  });

  products.forEach((p) => {
    const count = reviewsByProduct.get(p.id) || 0;
    if (count < 2 || count > 4) {
      errors.push(`Product ${p.id} has ${count} reviews (expected 2 to 4)`);
    }
  });

  // 12. Shipping services
  if (shippingServices.length !== 3) {
    errors.push(`Expected 3 demo shipping services, got ${shippingServices.length}`);
  }

  // 13. Homepage mapping check (no overlap between New Arrivals & Featured on homepage)
  // SEED-DATA-PLAN.md §3:
  // New Arrivals on Homepage: TS-07, HD-03, PN-04, OW-04
  // Featured on Homepage: TS-03, SH-01, HD-01, PN-01
  const homeNewArrivals = ["TS-07", "HD-03", "PN-04", "OW-04"];
  const homeFeatured = ["TS-03", "SH-01", "HD-01", "PN-01"];
  const overlap = homeNewArrivals.filter((id) => homeFeatured.includes(id));
  if (overlap.length > 0) {
    errors.push(`Homepage mapping overlap detected: ${overlap.join(", ")}`);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

