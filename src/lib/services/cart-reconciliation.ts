import { CartItem, Inventory } from "@/types";

export type CartLineStatus = "available" | "reduced" | "unavailable";

export interface ReconciledCartLine {
  variantId: string;
  productId: string;
  quantity: number;
  availableStock: number;
  status: CartLineStatus;
  maxAllowedQuantity: number;
  message?: string;
}

export interface CartReconciliationResult {
  hasIssues: boolean;
  canCheckout: boolean;
  lines: ReconciledCartLine[];
  unavailableCount: number;
  reducedCount: number;
}

export const MAX_QUANTITY_PER_LINE = 5; // D-11 & BUSINESS-RULES.md §6

/**
 * Revalidates all items in the shopping bag against live inventory.
 * BUSINESS-RULES.md §6:
 * "Saat bag dibuka dan saat checkout: revalidasi semua baris.
 * Baris bermasalah diberi status 'unavailable' atau 'reduced' dengan tindakan:
 * sesuaikan quantity, ganti variant, atau hapus. Tidak ada penghapusan otomatis."
 */
export function reconcileCartLines(
  items: CartItem[],
  inventory: Inventory
): CartReconciliationResult {
  const lines: ReconciledCartLine[] = [];
  let unavailableCount = 0;
  let reducedCount = 0;

  for (const item of items) {
    const stockRecord = inventory[item.variantId];
    const availableStock = stockRecord ? Math.max(0, stockRecord.stock) : 0;
    const maxAllowed = Math.min(MAX_QUANTITY_PER_LINE, availableStock);

    let status: CartLineStatus = "available";
    let message: string | undefined;

    if (availableStock <= 0) {
      status = "unavailable";
      unavailableCount++;
      message = "Stok varian ini telah habis. Silakan pilih varian lain atau hapus dari bag.";
    } else if (item.quantity > availableStock) {
      status = "reduced";
      reducedCount++;
      message = `Stok tersisa hanya ${availableStock}. Jumlah pesanan harus disesuaikan.`;
    }

    lines.push({
      variantId: item.variantId,
      productId: item.productId,
      quantity: item.quantity,
      availableStock,
      status,
      maxAllowedQuantity: maxAllowed,
      message,
    });
  }

  const hasIssues = unavailableCount > 0 || reducedCount > 0;
  const canCheckout = items.length > 0 && !hasIssues;

  return {
    hasIssues,
    canCheckout,
    lines,
    unavailableCount,
    reducedCount,
  };
}

/**
 * Merges or adds an item to cart obeying BUSINESS-RULES.md §6:
 * "Add: validasi variant dan stok. Jika variant sama sudah ada, jumlah digabung, dibatasi min(5, stok)."
 */
export function mergeOrAddCartItem(
  items: CartItem[],
  newItem: { productId: string; variantId: string; quantity: number },
  inventory: Inventory
): { items: CartItem[]; success: boolean; addedQuantity: number; message?: string } {
  const stockRecord = inventory[newItem.variantId];
  const availableStock = stockRecord ? Math.max(0, stockRecord.stock) : 0;

  if (availableStock <= 0) {
    return {
      items,
      success: false,
      addedQuantity: 0,
      message: "Stok varian ini habis.",
    };
  }

  const existingIndex = items.findIndex((i) => i.variantId === newItem.variantId);
  const currentQty = existingIndex > -1 ? items[existingIndex].quantity : 0;
  const maxAllowed = Math.min(MAX_QUANTITY_PER_LINE, availableStock);

  if (currentQty >= maxAllowed) {
    return {
      items,
      success: false,
      addedQuantity: 0,
      message: `Batas maksimum pemesanan tercapai (maks. ${maxAllowed} item).`,
    };
  }

  const targetQty = Math.min(maxAllowed, currentQty + newItem.quantity);
  const actualAdded = targetQty - currentQty;

  let nextItems: CartItem[];
  if (existingIndex > -1) {
    nextItems = items.map((item, index) =>
      index === existingIndex ? { ...item, quantity: targetQty } : item
    );
  } else {
    nextItems = [
      ...items,
      {
        productId: newItem.productId,
        variantId: newItem.variantId,
        quantity: targetQty,
        addedAt: new Date().toISOString(),
      },
    ];
  }

  return {
    items: nextItems,
    success: true,
    addedQuantity: actualAdded,
    message: actualAdded < newItem.quantity
      ? `Hanya ${actualAdded} item ditambahkan karena batas ketersediaan stok.`
      : undefined,
  };
}

/**
 * Changes an existing cart item's variant.
 * BUSINESS-RULES.md §6:
 * "Edit variant: validasi stok variant tujuan. Jika variant tujuan sudah ada di bag,
 * gabungkan dan batasi min(5, stok)."
 */
export function changeItemVariant(
  items: CartItem[],
  currentVariantId: string,
  newVariantId: string,
  inventory: Inventory
): { items: CartItem[]; success: boolean; message?: string } {
  if (currentVariantId === newVariantId) {
    return { items, success: true };
  }

  const currentItem = items.find((i) => i.variantId === currentVariantId);
  if (!currentItem) {
    return { items, success: false, message: "Item tidak ditemukan di bag." };
  }

  const targetStockRecord = inventory[newVariantId];
  const targetStock = targetStockRecord ? Math.max(0, targetStockRecord.stock) : 0;

  if (targetStock <= 0) {
    return { items, success: false, message: "Stok varian tujuan habis." };
  }

  const targetExistingItem = items.find((i) => i.variantId === newVariantId);
  const maxAllowed = Math.min(MAX_QUANTITY_PER_LINE, targetStock);

  if (targetExistingItem) {
    // Merge into target existing item and remove currentItem
    const combinedQty = Math.min(maxAllowed, targetExistingItem.quantity + currentItem.quantity);
    const nextItems = items
      .filter((i) => i.variantId !== currentVariantId)
      .map((i) => (i.variantId === newVariantId ? { ...i, quantity: combinedQty } : i));

    return {
      items: nextItems,
      success: true,
      message: combinedQty < targetExistingItem.quantity + currentItem.quantity
        ? `Jumlah digabungkan dan dibatasi menjadi ${combinedQty} item sesuai stok.`
        : "Varian berhasil diubah dan jumlah digabungkan.",
    };
  }

  // Not in bag yet, just swap variantId with capped quantity
  const targetQty = Math.min(maxAllowed, currentItem.quantity);
  const nextItems = items.map((i) =>
    i.variantId === currentVariantId
      ? { ...i, variantId: newVariantId, quantity: targetQty }
      : i
  );

  return {
    items: nextItems,
    success: true,
  };
}

