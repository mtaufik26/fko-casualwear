import { Inventory } from "@/types";

export interface ItemStockCheck {
  variantId: string;
  quantity: number;
}

export interface StockValidationDetail {
  requested: number;
  available: number;
  sufficient: boolean;
}

export interface StockValidationResult {
  valid: boolean;
  details: Record<string, StockValidationDetail>;
  insufficientVariants: string[];
}

/**
 * Validates whether all requested items can be fulfilled by the provided inventory.
 */
export function validateStockAvailability(
  items: ItemStockCheck[],
  inventory: Inventory
): StockValidationResult {
  const details: Record<string, StockValidationDetail> = {};
  const insufficientVariants: string[] = [];

  for (const item of items) {
    const stockRecord = inventory[item.variantId];
    const available = stockRecord ? stockRecord.stock : 0;
    const sufficient = available >= item.quantity && item.quantity > 0;

    details[item.variantId] = {
      requested: item.quantity,
      available,
      sufficient,
    };

    if (!sufficient) {
      insufficientVariants.push(item.variantId);
    }
  }

  return {
    valid: insufficientVariants.length === 0,
    details,
    insufficientVariants,
  };
}

