"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { WishlistItem } from "@/types";
import {
  getStorageItem,
  setStorageItem,
  STORAGE_KEYS,
  isStorageAvailable,
} from "@/lib/storage";

interface WishlistContextValue {
  items: WishlistItem[];
  isHydrated: boolean;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (productId: string, variantId?: string) => boolean; // returns true if added, false if removed
  removeItem: (productId: string) => void;
  clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Initial Hydration from localStorage
  useEffect(() => {
    const stored = getStorageItem<WishlistItem[]>(STORAGE_KEYS.WISHLIST, []);
    setItems(stored);
    setIsHydrated(true);
  }, []);

  // Multi-Tab Sync (D-19)
  useEffect(() => {
    if (!isStorageAvailable()) return;

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.WISHLIST) {
        const updated = getStorageItem<WishlistItem[]>(STORAGE_KEYS.WISHLIST, []);
        setItems(updated);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const saveItems = useCallback(
    (newItems: WishlistItem[]) => {
      setItems(newItems);
      if (isHydrated) {
        setStorageItem(STORAGE_KEYS.WISHLIST, newItems);
      }
    },
    [isHydrated]
  );

  const isInWishlist = useCallback(
    (productId: string) => {
      return items.some((item) => item.productId === productId);
    },
    [items]
  );

  const toggleWishlist = useCallback(
    (productId: string, variantId?: string): boolean => {
      const exists = items.some((item) => item.productId === productId);
      if (exists) {
        saveItems(items.filter((item) => item.productId !== productId));
        return false;
      } else {
        const newItem: WishlistItem = {
          productId,
          variantId,
          addedAt: new Date().toISOString(),
        };
        saveItems([...items, newItem]);
        return true;
      }
    },
    [items, saveItems]
  );

  const removeItem = useCallback(
    (productId: string) => {
      saveItems(items.filter((item) => item.productId !== productId));
    },
    [items, saveItems]
  );

  const clearWishlist = useCallback(() => {
    saveItems([]);
  }, [saveItems]);

  const value = useMemo(
    () => ({
      items,
      isHydrated,
      isInWishlist,
      toggleWishlist,
      removeItem,
      clearWishlist,
    }),
    [items, isHydrated, isInWishlist, toggleWishlist, removeItem, clearWishlist]
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}

