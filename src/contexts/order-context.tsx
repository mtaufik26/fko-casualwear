"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import { Order } from "@/types";
import { seedOrders } from "@/data";
import { evaluateOrdersAutoProgress } from "@/lib/services";
import {
  getStorageItem,
  setStorageItem,
  STORAGE_KEYS,
  isStorageAvailable,
} from "@/lib/storage";
import { useAuth } from "./auth-context";

interface OrderContextValue {
  orders: Order[];
  allOrders: Order[];
  isHydrated: boolean;
  autoSimulate: boolean;
  setAutoSimulate: (enabled: boolean) => void;
  saveOrder: (order: Order) => void;
  getOrderByNumber: (orderNumber: string) => Order | undefined;
  getOrderById: (id: string) => Order | undefined;
  updateOrder: (orderNumber: string, updater: (prev: Order) => Order) => boolean;
}

const OrderContext = createContext<OrderContextValue | null>(null);

const AUTO_SIMULATE_TICK_MS = 5000;

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [autoSimulate, setAutoSimulateState] = useState<boolean>(true);
  const [isHydrated, setIsHydrated] = useState(false);
  const allOrdersRef = useRef<Order[]>([]);
  const { customer } = useAuth();

  // Initial Hydration from localStorage + Seed Injection + Catch-up Progression
  useEffect(() => {
    const storedAutoSim = getStorageItem<boolean>(
      STORAGE_KEYS.AUTO_SIMULATE_ORDERS,
      true
    );
    setAutoSimulateState(storedAutoSim);

    let initialOrders = getStorageItem<Order[]>(STORAGE_KEYS.ORDERS, []);
    const alreadySeeded = getStorageItem<boolean>(STORAGE_KEYS.ORDERS_SEEDED, false);

    if (!alreadySeeded) {
      const existingIds = new Set(initialOrders.map((o) => o.id));
      const missingSeeds = seedOrders.filter((s) => !existingIds.has(s.id));
      if (missingSeeds.length > 0) {
        initialOrders = [...initialOrders, ...missingSeeds];
      }
      setStorageItem(STORAGE_KEYS.ORDERS, initialOrders);
      setStorageItem(STORAGE_KEYS.ORDERS_SEEDED, true);
    }

    if (storedAutoSim && initialOrders.length > 0) {
      const progressed = evaluateOrdersAutoProgress(initialOrders, Date.now());
      if (progressed.changed) {
        initialOrders = progressed.orders;
        setStorageItem(STORAGE_KEYS.ORDERS, initialOrders);
      }
    }

    allOrdersRef.current = initialOrders;
    setAllOrders(initialOrders);
    setIsHydrated(true);
  }, []);

  // Multi-Tab Sync (D-19)
  useEffect(() => {
    if (!isStorageAvailable()) return;

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.ORDERS) {
        const updated = getStorageItem<Order[]>(STORAGE_KEYS.ORDERS, []);
        allOrdersRef.current = updated;
        setAllOrders(updated);
      } else if (e.key === STORAGE_KEYS.AUTO_SIMULATE_ORDERS) {
        const updatedAutoSim = getStorageItem<boolean>(
          STORAGE_KEYS.AUTO_SIMULATE_ORDERS,
          true
        );
        setAutoSimulateState(updatedAutoSim);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Time-based Auto-Progress Simulation Loop (togglable via Demo Controls)
  useEffect(() => {
    if (!isHydrated || !autoSimulate) return;

    const runTick = () => {
      const latest = getStorageItem<Order[]>(
        STORAGE_KEYS.ORDERS,
        allOrdersRef.current
      );
      const { orders: nextOrders, changed } = evaluateOrdersAutoProgress(
        latest,
        Date.now()
      );
      if (changed) {
        allOrdersRef.current = nextOrders;
        setAllOrders(nextOrders);
        setStorageItem(STORAGE_KEYS.ORDERS, nextOrders);
      }
    };

    // Evaluate immediately upon enabling, then poll periodically
    runTick();
    const intervalId = window.setInterval(runTick, AUTO_SIMULATE_TICK_MS);
    return () => window.clearInterval(intervalId);
  }, [isHydrated, autoSimulate]);

  const setAutoSimulate = useCallback((enabled: boolean) => {
    setAutoSimulateState(enabled);
    setStorageItem(STORAGE_KEYS.AUTO_SIMULATE_ORDERS, enabled);
  }, []);

  const saveAllOrders = useCallback(
    (ordersList: Order[]) => {
      allOrdersRef.current = ordersList;
      setAllOrders(ordersList);
      if (isHydrated) {
        setStorageItem(STORAGE_KEYS.ORDERS, ordersList);
      }
    },
    [isHydrated]
  );

  const saveOrder = useCallback(
    (order: Order) => {
      const currentList = allOrdersRef.current;
      const existingIndex = currentList.findIndex(
        (o) => o.orderNumber === order.orderNumber
      );
      const updated =
        existingIndex > -1
          ? currentList.map((o, idx) => (idx === existingIndex ? order : o))
          : [order, ...currentList];
      saveAllOrders(updated);
    },
    [saveAllOrders]
  );

  const updateOrder = useCallback(
    (orderNumber: string, updater: (prev: Order) => Order): boolean => {
      const currentList = allOrdersRef.current;
      const existing = currentList.find((o) => o.orderNumber === orderNumber);
      if (!existing) return false;

      const nextOrder = updater(existing);
      const updatedList = currentList.map((o) =>
        o.orderNumber === orderNumber ? nextOrder : o
      );
      saveAllOrders(updatedList);
      return true;
    },
    [saveAllOrders]
  );

  const getOrderByNumber = useCallback(
    (orderNumber: string) => {
      return allOrders.find((o) => o.orderNumber === orderNumber);
    },
    [allOrders]
  );

  const getOrderById = useCallback(
    (id: string) => {
      return allOrders.find((o) => o.id === id);
    },
    [allOrders]
  );

  // Filter orders according to D-16:
  // - If signed in: orders with customerId === customer.id OR contactEmail === customer.email
  // - If signed out: orders with ownerType === 'guest'
  const filteredOrders = useMemo(() => {
    if (customer) {
      return allOrders.filter(
        (o) =>
          o.customerId === customer.id ||
          o.contactEmail.toLowerCase() === customer.email.toLowerCase()
      );
    }
    return allOrders.filter((o) => o.ownerType === "guest");
  }, [allOrders, customer]);

  const value = useMemo(
    () => ({
      orders: filteredOrders,
      allOrders,
      isHydrated,
      autoSimulate,
      setAutoSimulate,
      saveOrder,
      getOrderByNumber,
      getOrderById,
      updateOrder,
    }),
    [
      filteredOrders,
      allOrders,
      isHydrated,
      autoSimulate,
      setAutoSimulate,
      saveOrder,
      getOrderByNumber,
      getOrderById,
      updateOrder,
    ]
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrders must be used within an OrderProvider");
  }
  return context;
}
