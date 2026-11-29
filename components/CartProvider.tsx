"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { MAX_QTY, isCartItem, type CartItem, type SizeId } from "@/lib/shop";

type Cart = {
  items: CartItem[];
  count: number;
  add: (slug: string, size: SizeId, qty: number) => void;
  setQty: (slug: string, size: SizeId, qty: number) => void;
  clear: () => void;
};

const STORAGE_KEY = "baykava-cart";

const CartContext = createContext<Cart>({ items: [], count: 0, add: () => {}, setQty: () => {}, clear: () => {} });

function load(): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter(isCartItem) : [];
  } catch {
    return [];
  }
}

/** Cart kept in this browser until an order request is sent. */
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after hydration
    setItems(load());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, loaded]);

  const setQty = (slug: string, size: SizeId, qty: number) =>
    setItems((prev) => {
      const rest = prev.filter((i) => !(i.slug === slug && i.size === size));
      if (qty <= 0) return rest;
      const next = { slug, size, qty: Math.min(qty, MAX_QTY) };
      const at = prev.findIndex((i) => i.slug === slug && i.size === size);
      if (at === -1) return [...prev, next];
      const copy = [...prev];
      copy[at] = next;
      return copy;
    });

  const add = (slug: string, size: SizeId, qty: number) => {
    const current = items.find((i) => i.slug === slug && i.size === size)?.qty ?? 0;
    setQty(slug, size, current + qty);
  };

  const count = items.reduce((n, i) => n + i.qty, 0);

  return <CartContext.Provider value={{ items, count, add, setQty, clear: () => setItems([]) }}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
