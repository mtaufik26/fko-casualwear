import { Order, OrderStatus } from "@/types";
import { advanceOrderStatus } from "./transaction-service";

/**
 * Realistic simulated stage durations (ms) for active live orders
 * when Auto-Progress Simulation is enabled.
 */
export const AUTO_PROGRESS_DELAYS_MS: Partial<Record<OrderStatus, number>> = {
  paid: 15_000,       // 15s after payment verified -> processing
  processing: 30_000, // 30s packing in warehouse -> shipped
  shipped: 45_000,    // 45s demo transit -> delivered
};

export function getLastStatusTimestampMs(order: Order): number {
  const lastEntry = order.statusHistory[order.statusHistory.length - 1];
  const iso = lastEntry?.at ?? order.createdAt;
  const ms = new Date(iso).getTime();
  return Number.isNaN(ms) ? 0 : ms;
}

/**
 * Evaluates a single order for time-based automatic status progression.
 * - Preserves showcase seed orders (isSeed === true) at their assigned states unless manually advanced.
 * - Never auto-advances pending_payment, delivered, or cancelled orders.
 * - Never modifies stock (delegates strictly to pure advanceOrderStatus).
 */
export function evaluateOrderAutoProgress(
  order: Order,
  nowMs: number = Date.now()
): { order: Order; changed: boolean } {
  if (order.isSeed) {
    return { order, changed: false };
  }

  let current = order;
  let changed = false;

  // Bounded 3-step catch-up (paid -> processing -> shipped -> delivered)
  for (let step = 0; step < 3; step++) {
    const delayMs = AUTO_PROGRESS_DELAYS_MS[current.status];
    if (!delayMs) break;

    const lastAtMs = getLastStatusTimestampMs(current);
    if (lastAtMs <= 0 || nowMs - lastAtMs < delayMs) {
      break;
    }

    const nextTimestampIso = new Date(lastAtMs + delayMs).toISOString();
    const res = advanceOrderStatus(current, nextTimestampIso);
    if (!res.success) {
      break;
    }

    current = res.data;
    changed = true;
  }

  return { order: current, changed };
}

/**
 * Evaluates a full list of orders for automatic lifecycle progression.
 */
export function evaluateOrdersAutoProgress(
  orders: Order[],
  nowMs: number = Date.now()
): { orders: Order[]; changed: boolean } {
  let anyChanged = false;
  const nextOrders = orders.map((order) => {
    const res = evaluateOrderAutoProgress(order, nowMs);
    if (res.changed) {
      anyChanged = true;
    }
    return res.order;
  });

  return { orders: anyChanged ? nextOrders : orders, changed: anyChanged };
}

