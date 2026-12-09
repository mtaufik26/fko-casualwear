"use client";

import React from "react";
import { CartProvider } from "./cart-context";
import { WishlistProvider } from "./wishlist-context";
import { AuthProvider } from "./auth-context";
import { OrderProvider } from "./order-context";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <OrderProvider>{children}</OrderProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export * from "./cart-context";
export * from "./wishlist-context";
export * from "./auth-context";
export * from "./order-context";

