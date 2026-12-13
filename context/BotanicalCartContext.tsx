"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { BotanicalProduct, ProductVariant, FEATURED_PRODUCTS } from "@/data/botanicals";

export interface CartItem {
  id: string; // unique item key: `${product.id}-${variant?.id || 'standard'}`
  product: BotanicalProduct;
  quantity: number;
  selectedVariant?: ProductVariant;
}

interface BotanicalCartContextType {
  items: CartItem[];
  addItem: (product: BotanicalProduct, variant?: ProductVariant, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  totalGrams: number;
  totalItemsCount: number;
  subtotalINR: number;
}

const BotanicalCartContext = createContext<BotanicalCartContextType | undefined>(
  undefined
);

const CART_STORAGE_KEY = "vedaroot_cart_v1";

export function BotanicalCartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<CartItem[]>(() => {
    // Initial fallback item
    if (FEATURED_PRODUCTS.length > 0) {
      return [
        {
          id: `${FEATURED_PRODUCTS[0].id}-standard`,
          product: FEATURED_PRODUCTS[0],
          quantity: 1,
          selectedVariant: FEATURED_PRODUCTS[0].variants?.[0],
        },
      ];
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Restore cart from localStorage upon client hydration
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setItems(parsed);
        }
      }
    } catch {
      // LocalStorage access fallback
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Persist cart to localStorage on item change
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Quota or storage fallback
    }
  }, [items, isHydrated]);

  const addItem = (
    product: BotanicalProduct,
    variant?: ProductVariant,
    quantityToAdd = 1
  ) => {
    const chosenVariant = variant || product.variants?.[0];
    const itemId = chosenVariant
      ? `${product.id}-${chosenVariant.id}`
      : `${product.id}-standard`;

    setItems((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantityToAdd }
            : item
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          product,
          quantity: quantityToAdd,
          selectedVariant: chosenVariant,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setItems([]);

  // Calculate total net grams
  const totalGrams = items.reduce((acc, item) => {
    const label = item.selectedVariant?.name || item.product.netWeight;
    const match = label.match(/(\d+)g/);
    const grams = match ? parseInt(match[1], 10) : 120;
    return acc + grams * item.quantity;
  }, 0);

  // Calculate total items count (sum of quantities)
  const totalItemsCount = items.reduce((acc, item) => acc + item.quantity, 0);

  // Calculate subtotal in INR (₹)
  const subtotalINR = items.reduce((acc, item) => {
    const unitPrice =
      item.selectedVariant?.priceINR ?? item.product.priceINR ?? 399;
    return acc + unitPrice * item.quantity;
  }, 0);

  return (
    <BotanicalCartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        totalGrams,
        totalItemsCount,
        subtotalINR,
      }}
    >
      {children}
    </BotanicalCartContext.Provider>
  );
}

export function useBotanicalCart() {
  const context = useContext(BotanicalCartContext);
  if (!context) {
    throw new Error(
      "useBotanicalCart must be used within a BotanicalCartProvider"
    );
  }
  return context;
}
