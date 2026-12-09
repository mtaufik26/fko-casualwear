"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { CartItem } from "@/types";
import { products, seedInventory } from "@/data";
import {
  getStorageItem,
  setStorageItem,
  STORAGE_KEYS,
  isStorageAvailable,
} from "@/lib/storage";

import { Inventory } from "@/types";
import {
  reconcileCartLines,
  mergeOrAddCartItem,
  changeItemVariant,
  CartReconciliationResult,
  MAX_QUANTITY_PER_LINE,
} from "@/lib/services";

interface AddItemResult {
  success: boolean;
  message?: string;
  addedQuantity?: number;
}

interface CartContextValue {
  items: CartItem[];
  isHydrated: boolean;
  itemCount: number;
  subtotal: number;
  isDrawerOpen: boolean;
  reconciliation: CartReconciliationResult;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  addItem: (productId: string, variantId: string, quantity?: number) => AddItemResult;
  updateQuantity: (variantId: string, quantity: number) => boolean;
  adjustQuantityToMax: (variantId: string) => void;
  editVariant: (currentVariantId: string, newVariantId: string) => { success: boolean; message?: string };
  revalidateCart: () => CartReconciliationResult;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => setIsDrawerOpen((prev) => !prev), []);

  // Initial Hydration from localStorage
  useEffect(() => {
    const stored = getStorageItem<CartItem[]>(STORAGE_KEYS.CART, []);
    setItems(stored);
    setIsHydrated(true);
  }, []);

  // Multi-Tab Sync (D-19)
  useEffect(() => {
    if (!isStorageAvailable()) return;

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.CART) {
        const updated = getStorageItem<CartItem[]>(STORAGE_KEYS.CART, []);
        setItems(updated);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Persist items whenever they change (after hydration)
  const saveItems = useCallback(
    (newItems: CartItem[]) => {
      setItems(newItems);
      if (isHydrated) {
        setStorageItem(STORAGE_KEYS.CART, newItems);
      }
    },
    [isHydrated]
  );

  // Live inventory snapshot helper
  const getLiveInventory = useCallback((): Inventory => {
    const localInv = getStorageItem<Record<string, { stock: number; variantId?: string }>>(
      STORAGE_KEYS.INVENTORY,
      {}
    );
    const merged: Inventory = { ...seedInventory };
    for (const [vId, rec] of Object.entries(localInv)) {
      if (rec && typeof rec.stock === "number") {
        merged[vId] = {
          variantId: vId,
          stock: rec.stock,
        };
      }
    }
    return merged;
  }, []);

  // Live stock reconciliation
  const reconciliation = useMemo(() => {
    return reconcileCartLines(items, getLiveInventory());
  }, [items, getLiveInventory]);

  const revalidateCart = useCallback(() => {
    return reconcileCartLines(items, getLiveInventory());
  }, [items, getLiveInventory]);

  const addItem = useCallback(
    (productId: string, variantId: string, quantity = 1): AddItemResult => {
      const inv = getLiveInventory();
      const res = mergeOrAddCartItem(items, { productId, variantId, quantity }, inv);
      if (res.success) {
        saveItems(res.items);
      }
      return {
        success: res.success,
        message: res.message,
        addedQuantity: res.addedQuantity,
      };
    },
    [items, getLiveInventory, saveItems]
  );

  const updateQuantity = useCallback(
    (variantId: string, quantity: number): boolean => {
      if (quantity < 1) {
        saveItems(items.filter((i) => i.variantId !== variantId));
        return true;
      }

      const inv = getLiveInventory();
      const stockRecord = inv[variantId];
      const availableStock = stockRecord ? Math.max(0, stockRecord.stock) : 0;
      const maxAllowed = Math.min(MAX_QUANTITY_PER_LINE, availableStock);
      const targetQty = Math.min(quantity, maxAllowed);

      const nextItems = items.map((item) =>
        item.variantId === variantId ? { ...item, quantity: targetQty } : item
      );

      saveItems(nextItems);
      return targetQty === quantity;
    },
    [items, getLiveInventory, saveItems]
  );

  const adjustQuantityToMax = useCallback(
    (variantId: string) => {
      const inv = getLiveInventory();
      const stockRecord = inv[variantId];
      const availableStock = stockRecord ? Math.max(0, stockRecord.stock) : 0;

      if (availableStock <= 0) {
        // If 0, keep it or let user remove
        return;
      }

      const maxAllowed = Math.min(MAX_QUANTITY_PER_LINE, availableStock);
      const nextItems = items.map((item) =>
        item.variantId === variantId ? { ...item, quantity: maxAllowed } : item
      );
      saveItems(nextItems);
    },
    [items, getLiveInventory, saveItems]
  );

  const editVariant = useCallback(
    (currentVariantId: string, newVariantId: string): { success: boolean; message?: string } => {
      const inv = getLiveInventory();
      const res = changeItemVariant(items, currentVariantId, newVariantId, inv);
      if (res.success) {
        saveItems(res.items);
      }
      return { success: res.success, message: res.message };
    },
    [items, getLiveInventory, saveItems]
  );

  const removeItem = useCallback(
    (variantId: string) => {
      saveItems(items.filter((i) => i.variantId !== variantId));
    },
    [items, saveItems]
  );

  const clearCart = useCallback(() => {
    saveItems([]);
  }, [saveItems]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      const price = product?.price ?? 0;
      return sum + price * item.quantity;
    }, 0);
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      isHydrated,
      itemCount,
      subtotal,
      isDrawerOpen,
      reconciliation,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      updateQuantity,
      adjustQuantityToMax,
      editVariant,
      revalidateCart,
      removeItem,
      clearCart,
    }),
    [
      items,
      isHydrated,
      itemCount,
      subtotal,
      isDrawerOpen,
      reconciliation,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      updateQuantity,
      adjustQuantityToMax,
      editVariant,
      revalidateCart,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

