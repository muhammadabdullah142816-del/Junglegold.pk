"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from "react";
import type { CartItem } from "@/types/database";

type State = { items: CartItem[] };
type Action =
  | { type: "ADD"; item: CartItem }
  | { type: "REMOVE"; id: string; size: string }
  | { type: "QTY"; id: string; size: string; quantity: number }
  | { type: "CLEAR" }
  | { type: "SET_CART"; items: CartItem[] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD": {
      const exists = state.items.find(
        (i) => i.id === action.item.id && i.size === action.item.size
      );
      const items = exists
        ? state.items.map((i) =>
            i.id === action.item.id && i.size === action.item.size
              ? { ...i, quantity: i.quantity + action.item.quantity }
              : i
          )
        : [...state.items, action.item];
      return { items };
    }
    case "REMOVE":
      return { items: state.items.filter((i) => !(i.id === action.id && i.size === action.size)) };
    case "QTY":
      return {
        items: state.items.map((i) =>
          i.id === action.id && i.size === action.size ? { ...i, quantity: action.quantity } : i
        ),
      };
    case "CLEAR":
      return { items: [] };
    case "SET_CART":
      return { items: action.items };
    default:
      return state;
  }
}

const CartCtx = createContext<{
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (id: string, size: string) => void;
  setQty: (id: string, size: string, quantity: number) => void;
  clear: () => void;
  total: number;
  count: number;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
} | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [state, dispatch] = useReducer(reducer, { items: [] });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("jg-cart") || "null");
      if (stored && Array.isArray(stored.items)) {
        dispatch({ type: "SET_CART", items: stored.items });
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem("jg-cart", JSON.stringify(state));
      } catch {}
    }
  }, [state, hydrated]);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const add = useCallback((item: CartItem) => dispatch({ type: "ADD", item }), []);
  const remove = useCallback((id: string, size: string) => dispatch({ type: "REMOVE", id, size }), []);
  const setQty = useCallback(
    (id: string, size: string, quantity: number) => dispatch({ type: "QTY", id, size, quantity }),
    []
  );
  const clear = useCallback(() => dispatch({ type: "CLEAR" }), []);

  const total = useMemo(
    () => state.items.reduce((s, i) => s + i.price * i.quantity, 0),
    [state.items]
  );
  const count = useMemo(
    () => state.items.reduce((s, i) => s + i.quantity, 0),
    [state.items]
  );

  const value = useMemo(
    () => ({
      items: state.items,
      add,
      remove,
      setQty,
      clear,
      total,
      count,
      drawerOpen,
      openDrawer,
      closeDrawer,
    }),
    [state.items, add, remove, setQty, clear, total, count, drawerOpen, openDrawer, closeDrawer]
  );

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
};
