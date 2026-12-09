// Pure Transaction Domain Services (BUSINESS-RULES.md §3, §4, §5)
// Contains state machines, stock deduction/restoration, and idempotency guarantees.

import {
  Order,
  OrderItemSnapshot,
  OrderStatus,
  PaymentStatus,
  PaymentMethod,
  Inventory,
  Address,
  ShippingService,
} from "@/types";
import { generateOrderNumber, generateTrackingNumber } from "./order-number";
import { calculateSubtotal, calculateOrderTotal } from "./calculation";
import { validateStockAvailability } from "./stock-validation";

export interface CreateOrderParams {
  ownerType: "guest" | "account";
  customerId: string | null;
  contactEmail: string;
  items: OrderItemSnapshot[];
  shippingAddress: Address;
  shippingService: ShippingService;
  paymentMethod: PaymentMethod;
  currentInventory: Inventory;
  existingOrderNumbers?: string[];
}

export type TransactionResult<T> =
  | { success: true; data: T }
  | { success: false; error: string; details?: any };

/**
 * T1 & T2: Confirm Order
 * Creates an immutable order snapshot and applies initial stock rules.
 */
export function createOrderTransaction(params: CreateOrderParams): TransactionResult<{
  order: Order;
  inventory: Inventory;
}> {
  const {
    ownerType,
    customerId,
    contactEmail,
    items,
    shippingAddress,
    shippingService,
    paymentMethod,
    currentInventory,
    existingOrderNumbers = [],
  } = params;

  if (!items || items.length === 0) {
    return { success: false, error: "Pesanan harus memuat setidaknya 1 item." };
  }

  // Validate stock before placing order
  const stockValidation = validateStockAvailability(
    items.map((i) => ({ variantId: i.variantId, quantity: i.quantity })),
    currentInventory
  );

  if (!stockValidation.valid) {
    return {
      success: false,
      error: "Stok tidak mencukupi untuk beberapa item.",
      details: stockValidation.details,
    };
  }

  const now = new Date().toISOString();
  const orderNumber = generateOrderNumber(new Date(), existingOrderNumbers);
  const subtotal = calculateSubtotal(items);
  const total = calculateOrderTotal(subtotal, shippingService.fee);

  const isCOD = paymentMethod === "cod";
  const initialStatus: OrderStatus = isCOD ? "processing" : "pending_payment";
  const initialPaymentStatus: PaymentStatus = "pending";
  const stockDeducted = isCOD; // COD deducts immediately on confirmation (T2)

  let nextInventory = { ...currentInventory };

  if (isCOD) {
    // Deduct stock immediately
    for (const item of items) {
      const currentStock = nextInventory[item.variantId]?.stock ?? 0;
      nextInventory[item.variantId] = {
        variantId: item.variantId,
        stock: Math.max(0, currentStock - item.quantity),
      };
    }
  }

  const order: Order = {
    id: `ord-${Date.now()}`,
    orderNumber,
    createdAt: now,
    ownerType,
    customerId,
    contactEmail: contactEmail.trim().toLowerCase(),
    items: items.map((i) => ({ ...i })), // shallow clone for snapshot immutability
    shippingAddress: { ...shippingAddress },
    shippingService: { ...shippingService },
    subtotal,
    shippingFee: shippingService.fee,
    total,
    paymentMethod,
    paymentStatus: initialPaymentStatus,
    status: initialStatus,
    stockDeducted,
    stockRestored: false,
    paymentAttempts: [],
    statusHistory: isCOD
      ? [
          { status: "pending_payment", at: now, note: "Order placed" },
          { status: "processing", at: now, note: "COD confirmed" },
        ]
      : [{ status: "pending_payment", at: now, note: "Order placed" }],
    tracking: null,
    cancellation: null,
  };

  return {
    success: true,
    data: { order, inventory: nextInventory },
  };
}

export type PaymentExecutionResult =
  | { type: "success"; nextOrder: Order; nextInventory: Inventory }
  | { type: "alreadyApplied"; nextOrder: Order; nextInventory: Inventory }
  | { type: "insufficientStock"; currentOrder: Order; details: any }
  | { type: "invalidStatus"; error: string };

/**
 * T3 & T3b: Simulate Successful Payment
 * Deducts stock once, sets order to paid, idempotent on repeat calls.
 */
export function simulateSuccessfulPayment(
  order: Order,
  inventory: Inventory
): PaymentExecutionResult {
  // Invariant 5: Calling T3 when already paid is idempotent
  if (order.status === "paid" || order.paymentStatus === "paid") {
    return {
      type: "alreadyApplied",
      nextOrder: order,
      nextInventory: inventory,
    };
  }

  if (order.status !== "pending_payment") {
    return {
      type: "invalidStatus",
      error: `Hanya pesanan pending_payment yang dapat dibayar (status saat ini: ${order.status}).`,
    };
  }

  // T3b: Revalidate stock before deducting
  const stockCheck = validateStockAvailability(
    order.items.map((i) => ({ variantId: i.variantId, quantity: i.quantity })),
    inventory
  );

  if (!stockCheck.valid) {
    return {
      type: "insufficientStock",
      currentOrder: order,
      details: stockCheck.details,
    };
  }

  const now = new Date().toISOString();
  const nextInventory = { ...inventory };

  // Deduct stock if not already deducted (Invariant 1)
  let nextStockDeducted = order.stockDeducted;
  if (!order.stockDeducted) {
    for (const item of order.items) {
      const currentStock = nextInventory[item.variantId]?.stock ?? 0;
      nextInventory[item.variantId] = {
        variantId: item.variantId,
        stock: Math.max(0, currentStock - item.quantity),
      };
    }
    nextStockDeducted = true;
  }

  const nextOrder: Order = {
    ...order,
    status: "paid",
    paymentStatus: "paid",
    stockDeducted: nextStockDeducted,
    paymentAttempts: [
      ...order.paymentAttempts,
      {
        id: `att-${Date.now()}`,
        at: now,
        result: "success",
        method: order.paymentMethod,
      },
    ],
    statusHistory: [
      ...order.statusHistory,
      { status: "paid", at: now, note: "Payment successful" },
    ],
  };

  return {
    type: "success",
    nextOrder,
    nextInventory,
  };
}

/**
 * T4: Simulate Failed Payment
 * Records failure attempt, keeps order pending_payment, NEVER deducts stock.
 */
export function simulateFailedPayment(order: Order): TransactionResult<Order> {
  if (order.status !== "pending_payment") {
    return {
      success: false,
      error: "Hanya pesanan pending_payment yang dapat disimulasikan gagal.",
    };
  }

  const now = new Date().toISOString();
  const nextOrder: Order = {
    ...order,
    paymentStatus: "failed",
    paymentAttempts: [
      ...order.paymentAttempts,
      {
        id: `att-${Date.now()}`,
        at: now,
        result: "failed",
        method: order.paymentMethod,
      },
    ],
  };

  return { success: true, data: nextOrder };
}

/**
 * T5: Change Payment Method
 * Allows changing non-COD methods on pending_payment order.
 */
export function changePaymentMethod(
  order: Order,
  newMethod: PaymentMethod
): TransactionResult<Order> {
  if (order.status !== "pending_payment") {
    return {
      success: false,
      error: "Metode pembayaran hanya dapat diubah saat order berstatus pending_payment.",
    };
  }

  if (newMethod === "cod") {
    return {
      success: false,
      error: "Metode COD hanya dapat dipilih saat checkout awal.",
    };
  }

  const nextOrder: Order = {
    ...order,
    paymentMethod: newMethod,
    paymentStatus: "pending",
  };

  return { success: true, data: nextOrder };
}

/**
 * T6: Advance Order Status (Demo Controls)
 * Step-by-step: paid -> processing -> shipped -> delivered.
 * For COD: starts from processing.
 */
export function advanceOrderStatus(
  order: Order,
  timestampIso?: string
): TransactionResult<Order> {
  if (order.status === "cancelled") {
    return { success: false, error: "Pesanan yang dibatalkan tidak dapat dimajukan statusnya." };
  }

  const now = timestampIso ?? new Date().toISOString();
  let nextStatus: OrderStatus | null = null;
  let nextPaymentStatus = order.paymentStatus;
  let nextTracking = order.tracking;

  switch (order.status) {
    case "paid":
      nextStatus = "processing";
      break;

    case "processing":
      nextStatus = "shipped";
      if (!nextTracking) {
        nextTracking = {
          number: generateTrackingNumber(),
          events: [
            {
              at: now,
              statusKey: "shipped",
              message: {
                id: "Pesanan telah diserahkan ke kurir demo.",
                en: "Package handed over to demo courier.",
              },
            },
          ],
        };
      }
      break;

    case "shipped":
      nextStatus = "delivered";
      // If COD, delivering the package marks payment as paid (D-06)
      if (order.paymentMethod === "cod") {
        nextPaymentStatus = "paid";
      }
      if (nextTracking) {
        nextTracking = {
          ...nextTracking,
          events: [
            ...nextTracking.events,
            {
              at: now,
              statusKey: "delivered",
              message: {
                id: "Paket telah sampai di alamat tujuan.",
                en: "Package delivered to destination address.",
              },
            },
          ],
        };
      }
      break;

    default:
      return {
        success: false,
        error: `Tidak dapat memajukan status dari "${order.status}".`,
      };
  }

  const nextOrder: Order = {
    ...order,
    status: nextStatus,
    paymentStatus: nextPaymentStatus,
    tracking: nextTracking,
    statusHistory: [
      ...order.statusHistory,
      { status: nextStatus, at: now, note: `Status advanced to ${nextStatus}` },
    ],
  };

  return { success: true, data: nextOrder };
}

export type CancelExecutionResult =
  | { type: "success"; nextOrder: Order; nextInventory: Inventory }
  | { type: "alreadyApplied"; nextOrder: Order; nextInventory: Inventory }
  | { type: "ineligible"; error: string };

/**
 * T7: Cancel Order
 * Eligibility: pending_payment, paid, processing.
 * Restores stock exactly once if stock was deducted. Idempotent on repeat calls.
 */
export function cancelOrderTransaction(
  order: Order,
  inventory: Inventory,
  reason?: string
): CancelExecutionResult {
  // Idempotency: if already cancelled, return existing state safely
  if (order.status === "cancelled") {
    return {
      type: "alreadyApplied",
      nextOrder: order,
      nextInventory: inventory,
    };
  }

  // Eligibility check: D-05
  const eligibleStatuses: OrderStatus[] = ["pending_payment", "paid", "processing"];
  if (!eligibleStatuses.includes(order.status)) {
    return {
      type: "ineligible",
      error: `Pesanan dengan status "${order.status}" tidak dapat dibatalkan.`,
    };
  }

  const now = new Date().toISOString();
  const nextInventory = { ...inventory };

  // Restore stock if previously deducted and not yet restored (Invariant 2)
  let nextStockRestored = order.stockRestored;
  if (order.stockDeducted && !order.stockRestored) {
    for (const item of order.items) {
      const currentStock = nextInventory[item.variantId]?.stock ?? 0;
      nextInventory[item.variantId] = {
        variantId: item.variantId,
        stock: currentStock + item.quantity,
      };
    }
    nextStockRestored = true;
  }

  // Payment status mapping on cancellation:
  // paid -> refunded (D-08)
  // pending/failed -> cancelled
  let nextPaymentStatus: PaymentStatus = "cancelled";
  if (order.paymentStatus === "paid") {
    nextPaymentStatus = "refunded";
  }

  const nextOrder: Order = {
    ...order,
    status: "cancelled",
    paymentStatus: nextPaymentStatus,
    stockRestored: nextStockRestored,
    cancellation: {
      at: now,
      reason,
      fromStatus: order.status,
    },
    statusHistory: [
      ...order.statusHistory,
      { status: "cancelled", at: now, note: reason ?? "Order cancelled by user" },
    ],
  };

  return {
    type: "success",
    nextOrder,
    nextInventory,
  };
}

