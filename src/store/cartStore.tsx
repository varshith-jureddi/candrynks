"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { FlavorSlug, OrderType, PackSize, getProductBySlug } from "@/data/products";

export interface CartItem {
  key: string; // `${slug}-${pack}-${orderType}`
  slug: FlavorSlug;
  pack: PackSize;
  orderType: OrderType;
  quantity: number;
  unitPrice: number;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isCartOpen: boolean;
  isMenuOpen: boolean;
  isCreditsOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
  openCredits: () => void;
  closeCredits: () => void;
  addItem: (slug: FlavorSlug, pack: PackSize, orderType: OrderType, quantity?: number) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  headerTheme: "light" | "dark";
  setHeaderTheme: (theme: "light" | "dark") => void;
  announcementDismissed: boolean;
  dismissAnnouncement: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "candrynks_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCreditsOpen, setIsCreditsOpen] = useState(false);
  const [headerTheme, setHeaderTheme] = useState<"light" | "dark">("dark");
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  const addItem = useCallback(
    (slug: FlavorSlug, pack: PackSize, orderType: OrderType, quantity = 1) => {
      const product = getProductBySlug(slug);
      if (!product) return;
      const effectiveOrderType: OrderType = pack === 24 ? orderType : "single";
      const unitPrice =
        pack === 12
          ? product.price12
          : effectiveOrderType === "subscription"
          ? product.price24Sub
          : product.price24;
      const key = `${slug}-${pack}-${effectiveOrderType}`;

      setItems((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [
          ...prev,
          { key, slug, pack, orderType: effectiveOrderType, quantity, unitPrice },
        ];
      });
      setIsMenuOpen(false);
      setIsCartOpen(true);
    },
    []
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal,
        isCartOpen,
        isMenuOpen,
        isCreditsOpen,
        openCart: () => {
          setIsMenuOpen(false);
          setIsCreditsOpen(false);
          setIsCartOpen(true);
        },
        closeCart: () => setIsCartOpen(false),
        toggleCart: () => {
          setIsMenuOpen(false);
          setIsCreditsOpen(false);
          setIsCartOpen((v) => !v);
        },
        openMenu: () => {
          setIsCartOpen(false);
          setIsCreditsOpen(false);
          setIsMenuOpen(true);
        },
        closeMenu: () => setIsMenuOpen(false),
        toggleMenu: () => {
          setIsCartOpen(false);
          setIsCreditsOpen(false);
          setIsMenuOpen((v) => !v);
        },
        openCredits: () => {
          setIsCartOpen(false);
          setIsMenuOpen(false);
          setIsCreditsOpen(true);
        },
        closeCredits: () => setIsCreditsOpen(false),
        addItem,
        updateQty,
        removeItem,
        clearCart,
        headerTheme,
        setHeaderTheme,
        announcementDismissed,
        dismissAnnouncement: () => setAnnouncementDismissed(true),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
