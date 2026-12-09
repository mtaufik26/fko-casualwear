// Order and Cart calculation services (BUSINESS-RULES.md §4 Invariant 6, DECISIONS-LOG.md D-10)

export interface CalculableItem {
  unitPrice: number;
  quantity: number;
}

/**
 * Calculates subtotal as sum of (unitPrice * quantity).
 * Guarantees integer IDR output.
 */
export function calculateSubtotal(items: CalculableItem[]): number {
  return items.reduce((sum, item) => {
    const lineTotal = Math.round(item.unitPrice) * Math.max(0, Math.floor(item.quantity));
    return sum + lineTotal;
  }, 0);
}

/**
 * Calculates total as (subtotal + shippingFee).
 * No taxes, vouchers, discounts, or thresholds.
 */
export function calculateOrderTotal(subtotal: number, shippingFee: number): number {
  return Math.max(0, Math.round(subtotal) + Math.max(0, Math.round(shippingFee)));
}

