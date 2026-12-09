import { Inventory, StockRecord } from "@/types";
import { products } from "./products";

// Generates deterministic seed inventory matching SEED-DATA-PLAN.md §4
export function generateSeedInventory(): Inventory {
  const inventory: Inventory = {};

  products.forEach((product) => {
    product.variants.forEach((variant, index) => {
      let stock = 12 + ((index * 3) % 8); // deterministic baseline between 10-18

      // Intentional Case 1: Total out of stock
      // AC-02 (all variants = 0)
      if (product.id === "AC-02") {
        stock = 0;
      }

      // Intentional Case 2: Size out of stock
      // TS-06 XXL = 0
      if (product.id === "TS-06" && variant.size === "XXL") {
        stock = 0;
      }
      // PN-01 size 32 = 0
      if (product.id === "PN-01" && variant.size === "32") {
        stock = 0;
      }

      // Intentional Case 3: Low stock (<= 5)
      // HD-03 M = 2
      if (product.id === "HD-03" && variant.size === "M") {
        stock = 2;
      }
      // OW-02 L (first color) = 1
      if (product.id === "OW-02" && variant.size === "L" && variant.colorId === product.colors[0].id) {
        stock = 1;
      }
      // SH-04 S = 3
      if (product.id === "SH-04" && variant.size === "S") {
        stock = 3;
      }
      // PN-01 size 34 = 4
      if (product.id === "PN-01" && variant.size === "34") {
        stock = 4;
      }
      // TS-01 S (first color) = 5
      if (product.id === "TS-01" && variant.size === "S" && variant.colorId === product.colors[0].id) {
        stock = 5;
      }

      const record: StockRecord = {
        variantId: variant.id,
        stock,
      };

      inventory[variant.id] = record;
    });
  });

  return inventory;
}

export const seedInventory: Inventory = generateSeedInventory();

