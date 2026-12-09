// Centralized LocalStorage Utility with Versioned Envelope & Safe Recovery
// Strictly adhering to TECHNICAL-ARCHITECTURE.md Addendum v2.0 & DECISIONS-LOG.md D-20

export const STORAGE_PREFIX = "fko:v1:";

export const STORAGE_KEYS = {
  CART: `${STORAGE_PREFIX}cart`,
  WISHLIST: `${STORAGE_PREFIX}wishlist`,
  SESSION: `${STORAGE_PREFIX}session`,
  CUSTOMERS: `${STORAGE_PREFIX}customers`,
  ORDERS: `${STORAGE_PREFIX}orders`,
  ORDERS_SEEDED: `${STORAGE_PREFIX}orders_seeded`,
  AUTO_SIMULATE_ORDERS: `${STORAGE_PREFIX}orders_auto_sim`,
  INVENTORY: `${STORAGE_PREFIX}inventory`,
  RECENT: `${STORAGE_PREFIX}recent`,
  REVIEWS: `${STORAGE_PREFIX}reviews`,
  NEWSLETTER: `${STORAGE_PREFIX}newsletter`,
  LOCALE: `${STORAGE_PREFIX}locale`,
} as const;

export type StorageKey = typeof STORAGE_KEYS[keyof typeof STORAGE_KEYS];

export interface StorageEnvelope<T> {
  version: number;
  updatedAt: string;
  data: T;
}

const CURRENT_VERSION = 1;

/**
 * Checks if window and localStorage are accessible
 */
export function isStorageAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const testKey = "__fko_test__";
    window.localStorage.setItem(testKey, testKey);
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

/**
 * Safely reads an item from localStorage wrapped in an envelope.
 * Recovers gracefully from parse errors, invalid schema, version mismatches, or malformed data shapes.
 */
export function getStorageItem<T>(
  key: string,
  fallback: T,
  validator?: (data: unknown) => boolean
): T {
  if (!isStorageAvailable()) {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }

    const parsed = JSON.parse(raw) as StorageEnvelope<T>;

    // Validate envelope structure
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      typeof parsed.version !== "number" ||
      !("data" in parsed)
    ) {
      console.warn(`[FKO Storage] Invalid envelope for key "${key}". Recovering with fallback.`);
      setStorageItem(key, fallback);
      return fallback;
    }

    // Check version
    if (parsed.version !== CURRENT_VERSION) {
      console.warn(
        `[FKO Storage] Version mismatch (${parsed.version} vs ${CURRENT_VERSION}) for key "${key}". Resetting.`
      );
      setStorageItem(key, fallback);
      return fallback;
    }

    // Deep shape validation against fallback type or custom validator
    if (validator) {
      if (!validator(parsed.data)) {
        console.warn(`[FKO Storage] Data validation failed for key "${key}". Recovering with fallback.`);
        setStorageItem(key, fallback);
        return fallback;
      }
    } else if (fallback !== undefined && fallback !== null) {
      if (Array.isArray(fallback) && !Array.isArray(parsed.data)) {
        console.warn(
          `[FKO Storage] Expected array for key "${key}" but received ${typeof parsed.data}. Recovering with fallback.`
        );
        setStorageItem(key, fallback);
        return fallback;
      }
      if (typeof fallback === "object" && !Array.isArray(fallback)) {
        if (typeof parsed.data !== "object" || parsed.data === null || Array.isArray(parsed.data)) {
          console.warn(
            `[FKO Storage] Expected object for key "${key}" but received ${typeof parsed.data}. Recovering with fallback.`
          );
          setStorageItem(key, fallback);
          return fallback;
        }
      } else if (typeof fallback === "boolean" && typeof parsed.data !== "boolean") {
        console.warn(`[FKO Storage] Expected boolean for key "${key}". Recovering with fallback.`);
        setStorageItem(key, fallback);
        return fallback;
      }
    }

    return parsed.data;
  } catch (error) {
    console.error(`[FKO Storage] Corrupt JSON in key "${key}". Recovering with fallback:`, error);
    try {
      setStorageItem(key, fallback);
    } catch {
      // Ignore write errors during fallback recovery
    }
    return fallback;
  }
}

/**
 * Writes an item to localStorage wrapped in the versioned envelope.
 */
export function setStorageItem<T>(key: string, data: T): void {
  if (!isStorageAvailable()) return;

  try {
    const envelope: StorageEnvelope<T> = {
      version: CURRENT_VERSION,
      updatedAt: new Date().toISOString(),
      data,
    };
    window.localStorage.setItem(key, JSON.stringify(envelope));
  } catch (error) {
    console.error(`[FKO Storage] Failed to set item for key "${key}":`, error);
  }
}

/**
 * Removes a specific item from localStorage
 */
export function removeStorageItem(key: string): void {
  if (!isStorageAvailable()) return;

  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    console.error(`[FKO Storage] Failed to remove item for key "${key}":`, error);
  }
}

/**
 * Reset Demo Data (D-17):
 * Clears all keys matching the prefix 'fko:*' from browser storage.
 */
export function resetAllDemoData(): void {
  if (!isStorageAvailable()) return;

  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && (key.startsWith("fko:") || key.startsWith("fko_"))) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => window.localStorage.removeItem(key));
    console.info(`[FKO Storage] Reset completed. Cleared ${keysToRemove.length} keys.`);
  } catch (error) {
    console.error("[FKO Storage] Error resetting demo data:", error);
  }
}

