"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type CartItem = {
  id: number;
  slug: string;
  name: string;
  price: number;
  image: string;
  qty: number;
  maxQty: number; // 20 for made-to-order, otherwise stock
};

export type LiteProduct = {
  id: number;
  slug: string;
  name: string;
  price: number;
  image: string;
  stock: number;
  madeToOrder: boolean;
};

type Ctx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  wishlist: number[];
  add: (p: LiteProduct, qty?: number) => void;
  setQty: (id: number, qty: number) => void;
  remove: (id: number) => void;
  clear: () => void;
  toggleWish: (id: number) => void;
  toast: (msg: string) => void;
  ready: boolean;
};

const CartCtx = createContext<Ctx | null>(null);

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside provider");
  return c;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem("mra_cart") || "[]"));
      setWishlist(JSON.parse(localStorage.getItem("mra_wish") || "[]"));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("mra_cart", JSON.stringify(items));
    localStorage.setItem("mra_wish", JSON.stringify(wishlist));
  }, [items, wishlist, ready]);

  const toast = useCallback((msg: string) => {
    setMessage(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(null), 2600);
  }, []);

  const add = useCallback(
    (p: LiteProduct, qty = 1) => {
      const maxQty = p.madeToOrder ? 20 : Math.max(p.stock, 0);
      if (maxQty < 1) {
        toast("Sorry, this piece is sold out");
        return;
      }
      setItems((prev) => {
        const found = prev.find((i) => i.id === p.id);
        if (found) {
          return prev.map((i) => (i.id === p.id ? { ...i, qty: Math.min(i.qty + qty, maxQty), maxQty } : i));
        }
        return [
          ...prev,
          { id: p.id, slug: p.slug, name: p.name, price: p.price, image: p.image, qty: Math.min(qty, maxQty), maxQty },
        ];
      });
      toast(`Added “${p.name}” to your bag ✨`);
    },
    [toast],
  );

  const setQty = useCallback((id: number, qty: number) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(qty, i.maxQty)) } : i)));
  }, []);
  const remove = useCallback((id: number) => setItems((prev) => prev.filter((i) => i.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);
  const toggleWish = useCallback(
    (id: number) => {
      setWishlist((prev) => {
        const has = prev.includes(id);
        toast(has ? "Removed from favourites" : "Saved to favourites 💙");
        return has ? prev.filter((x) => x !== id) : [...prev, id];
      });
    },
    [toast],
  );

  const value = useMemo<Ctx>(
    () => ({
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal: items.reduce((s, i) => s + i.qty * i.price, 0),
      wishlist,
      add,
      setQty,
      remove,
      clear,
      toggleWish,
      toast,
      ready,
    }),
    [items, wishlist, add, setQty, remove, clear, toggleWish, toast, ready],
  );

  return (
    <CartCtx.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4 transition-all duration-500 ${
          message ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div className="glass-dark max-w-sm rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-pearl shadow-2xl">
          {message}
        </div>
      </div>
    </CartCtx.Provider>
  );
}
