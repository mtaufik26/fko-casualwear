"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { Customer, Address } from "@/types";
import { demoCustomer, demoAddress } from "@/data/customer";
import {
  getStorageItem,
  setStorageItem,
  removeStorageItem,
  STORAGE_KEYS,
  isStorageAvailable,
} from "@/lib/storage";

interface AuthSession {
  customerId: string | null;
}

interface AuthContextValue {
  customer: Customer | null;
  addresses: Address[];
  isAuthenticated: boolean;
  isHydrated: boolean;
  signIn: (email: string) => { success: boolean; errorCode?: "not_found"; message?: string };
  signInAsDemo: () => void;
  register: (
    displayName: string,
    email: string
  ) => { success: boolean; errorCode?: "already_exists"; message?: string };
  signOut: () => void;
  updateProfile: (data: { displayName: string; email: string }) => boolean;
  addAddress: (addressData: Omit<Address, "id">) => Address;
  updateAddress: (address: Address) => boolean;
  deleteAddress: (addressId: string) => boolean;
  setDefaultAddress: (addressId: string) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const DEFAULT_CUSTOMERS_MAP: Record<string, Customer> = {
  [demoCustomer.id]: demoCustomer,
};

const DEFAULT_ADDRESSES_MAP: Record<string, Address> = {
  [demoAddress.id]: demoAddress,
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession>({ customerId: null });
  const [customers, setCustomers] = useState<Record<string, Customer>>(DEFAULT_CUSTOMERS_MAP);
  const [addressesMap, setAddressesMap] = useState<Record<string, Address>>(DEFAULT_ADDRESSES_MAP);
  const [isHydrated, setIsHydrated] = useState(false);

  // Initial Hydration from localStorage
  useEffect(() => {
    const storedCustomers = getStorageItem<Record<string, Customer>>(
      STORAGE_KEYS.CUSTOMERS,
      DEFAULT_CUSTOMERS_MAP
    );
    const storedSession = getStorageItem<AuthSession>(STORAGE_KEYS.SESSION, { customerId: null });
    const storedAddresses = getStorageItem<Record<string, Address>>(
      `${STORAGE_KEYS.CUSTOMERS}:addresses`,
      DEFAULT_ADDRESSES_MAP
    );

    setCustomers(storedCustomers);
    setAddressesMap(storedAddresses);
    setSession(storedSession);
    setIsHydrated(true);
  }, []);

  // Multi-Tab Sync (D-19)
  useEffect(() => {
    if (!isStorageAvailable()) return;

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.SESSION) {
        const updatedSession = getStorageItem<AuthSession>(STORAGE_KEYS.SESSION, { customerId: null });
        setSession(updatedSession);
      }
      if (e.key === STORAGE_KEYS.CUSTOMERS) {
        const updatedCust = getStorageItem<Record<string, Customer>>(STORAGE_KEYS.CUSTOMERS, DEFAULT_CUSTOMERS_MAP);
        setCustomers(updatedCust);
      }
      if (e.key === `${STORAGE_KEYS.CUSTOMERS}:addresses`) {
        const updatedAddr = getStorageItem<Record<string, Address>>(
          `${STORAGE_KEYS.CUSTOMERS}:addresses`,
          DEFAULT_ADDRESSES_MAP
        );
        setAddressesMap(updatedAddr);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const currentCustomer = useMemo(() => {
    if (!session.customerId) return null;
    return customers[session.customerId] || null;
  }, [session.customerId, customers]);

  const customerAddresses = useMemo(() => {
    if (!currentCustomer) return [];
    return currentCustomer.addressIds
      .map((id) => addressesMap[id])
      .filter((addr): addr is Address => addr !== undefined);
  }, [currentCustomer, addressesMap]);

  const saveCustomers = useCallback(
    (newCustMap: Record<string, Customer>) => {
      setCustomers(newCustMap);
      if (isHydrated) {
        setStorageItem(STORAGE_KEYS.CUSTOMERS, newCustMap);
      }
    },
    [isHydrated]
  );

  const saveAddresses = useCallback(
    (newAddressesMap: Record<string, Address>) => {
      setAddressesMap(newAddressesMap);
      if (isHydrated) {
        setStorageItem(`${STORAGE_KEYS.CUSTOMERS}:addresses`, newAddressesMap);
      }
    },
    [isHydrated]
  );

  const saveSession = useCallback(
    (newSession: AuthSession) => {
      setSession(newSession);
      if (isHydrated) {
        if (newSession.customerId) {
          setStorageItem(STORAGE_KEYS.SESSION, newSession);
        } else {
          removeStorageItem(STORAGE_KEYS.SESSION);
        }
      }
    },
    [isHydrated]
  );

  const signIn = useCallback(
    (email: string): { success: boolean; errorCode?: "not_found"; message?: string } => {
      const normalizedEmail = email.trim().toLowerCase();
      const matched = Object.values(customers).find(
        (c) => c.email.toLowerCase() === normalizedEmail
      );

      if (!matched) {
        return {
          success: false,
          errorCode: "not_found",
          message: "Email tidak ditemukan di akun demo lokal. Silakan daftar terlebih dahulu.",
        };
      }

      saveSession({ customerId: matched.id });
      return { success: true };
    },
    [customers, saveSession]
  );

  const signInAsDemo = useCallback(() => {
    // Ensure demo customer exists in map
    if (!customers[demoCustomer.id]) {
      const updated = { ...customers, [demoCustomer.id]: demoCustomer };
      saveCustomers(updated);
    }
    if (!addressesMap[demoAddress.id]) {
      const updatedAddr = { ...addressesMap, [demoAddress.id]: demoAddress };
      saveAddresses(updatedAddr);
    }
    saveSession({ customerId: demoCustomer.id });
  }, [customers, addressesMap, saveCustomers, saveAddresses, saveSession]);

  const register = useCallback(
    (
      displayName: string,
      email: string
    ): { success: boolean; errorCode?: "already_exists"; message?: string } => {
      const normalizedEmail = email.trim().toLowerCase();
      const existing = Object.values(customers).find(
        (c) => c.email.toLowerCase() === normalizedEmail
      );

      if (existing) {
        return {
          success: false,
          errorCode: "already_exists",
          message: "Email ini sudah terdaftar. Silakan langsung masuk.",
        };
      }

      const newId = `cust-${Date.now()}`;
      const newCustomer: Customer = {
        id: newId,
        displayName: displayName.trim(),
        email: normalizedEmail,
        addressIds: [],
        defaultAddressId: null,
        language: "id",
      };

      const updatedMap = { ...customers, [newId]: newCustomer };
      saveCustomers(updatedMap);
      saveSession({ customerId: newId });
      return { success: true };
    },
    [customers, saveCustomers, saveSession]
  );

  const signOut = useCallback(() => {
    saveSession({ customerId: null });
  }, [saveSession]);

  const updateProfile = useCallback(
    (data: { displayName: string; email: string }): boolean => {
      if (!currentCustomer) return false;
      const normalizedEmail = data.email.trim().toLowerCase();
      const emailTakenByOther = Object.values(customers).some(
        (c) => c.id !== currentCustomer.id && c.email.toLowerCase() === normalizedEmail
      );
      if (emailTakenByOther) {
        return false;
      }

      const updatedCustomer: Customer = {
        ...currentCustomer,
        displayName: data.displayName.trim(),
        email: normalizedEmail,
      };

      const updatedMap = { ...customers, [currentCustomer.id]: updatedCustomer };
      saveCustomers(updatedMap);
      return true;
    },
    [currentCustomer, customers, saveCustomers]
  );

  const addAddress = useCallback(
    (addressData: Omit<Address, "id">): Address => {
      if (!currentCustomer) {
        throw new Error("Must be logged in to add an address to customer profile");
      }

      const newAddrId = `addr-${Date.now()}`;
      const newAddress: Address = {
        ...addressData,
        id: newAddrId,
        country: addressData.country || "ID",
      };

      const updatedAddrMap = { ...addressesMap, [newAddrId]: newAddress };
      saveAddresses(updatedAddrMap);

      const isFirst = currentCustomer.addressIds.length === 0;
      const updatedCustomer: Customer = {
        ...currentCustomer,
        addressIds: [...currentCustomer.addressIds, newAddrId],
        defaultAddressId: isFirst ? newAddrId : currentCustomer.defaultAddressId,
      };

      const updatedCustMap = { ...customers, [currentCustomer.id]: updatedCustomer };
      saveCustomers(updatedCustMap);

      return newAddress;
    },
    [currentCustomer, addressesMap, customers, saveAddresses, saveCustomers]
  );

  const updateAddress = useCallback(
    (address: Address): boolean => {
      if (!currentCustomer || !currentCustomer.addressIds.includes(address.id)) {
        return false;
      }

      const updatedAddrMap = { ...addressesMap, [address.id]: address };
      saveAddresses(updatedAddrMap);
      return true;
    },
    [currentCustomer, addressesMap, saveAddresses]
  );

  const deleteAddress = useCallback(
    (addressId: string): boolean => {
      if (!currentCustomer || !currentCustomer.addressIds.includes(addressId)) {
        return false;
      }

      const remainingIds = currentCustomer.addressIds.filter((id) => id !== addressId);
      const newDefault =
        currentCustomer.defaultAddressId === addressId
          ? remainingIds[0] ?? null
          : currentCustomer.defaultAddressId;

      const updatedCustomer: Customer = {
        ...currentCustomer,
        addressIds: remainingIds,
        defaultAddressId: newDefault,
      };

      const updatedCustMap = { ...customers, [currentCustomer.id]: updatedCustomer };
      saveCustomers(updatedCustMap);

      const updatedAddrMap = { ...addressesMap };
      delete updatedAddrMap[addressId];
      saveAddresses(updatedAddrMap);

      return true;
    },
    [currentCustomer, customers, addressesMap, saveCustomers, saveAddresses]
  );

  const setDefaultAddress = useCallback(
    (addressId: string): boolean => {
      if (!currentCustomer || !currentCustomer.addressIds.includes(addressId)) {
        return false;
      }

      const updatedCustomer: Customer = {
        ...currentCustomer,
        defaultAddressId: addressId,
      };

      const updatedCustMap = { ...customers, [currentCustomer.id]: updatedCustomer };
      saveCustomers(updatedCustMap);
      return true;
    },
    [currentCustomer, customers, saveCustomers]
  );

  const value = useMemo(
    () => ({
      customer: currentCustomer,
      addresses: customerAddresses,
      isAuthenticated: !!currentCustomer,
      isHydrated,
      signIn,
      signInAsDemo,
      register,
      signOut,
      updateProfile,
      addAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress,
    }),
    [
      currentCustomer,
      customerAddresses,
      isHydrated,
      signIn,
      signInAsDemo,
      register,
      signOut,
      updateProfile,
      addAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

