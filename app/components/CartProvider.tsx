"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type CartItem = {
  id: number;
  title: string;
  image: string;
  price: number;
  quantity: number;
  size?: string;
  color?: string;
};

type AddItemInput = Omit<CartItem, "quantity">;

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (item: AddItemInput, quantity?: number) => void;
  updateQuantity: (id: number, size: string | undefined, quantity: number) => void;
  removeItem: (id: number, size?: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "shopco-cart-v1";

const EMPTY_ITEMS: CartItem[] = [];
let snapshot: CartItem[] = EMPTY_ITEMS;
let loaded = false;
const listeners = new Set<() => void>();

function itemKey(id: number, size?: string) {
  return `${id}::${size ?? ""}`;
}

function readSnapshot(): CartItem[] {
  if (typeof window === "undefined") return [];
  if (!loaded) {
    loaded = true;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          snapshot = parsed.filter(
            (item): item is CartItem =>
              typeof item === "object" &&
              item !== null &&
              typeof item.id === "number" &&
              typeof item.price === "number" &&
              typeof item.quantity === "number",
          );
        }
      }
    } catch {
      // Ignore malformed or unavailable storage.
    }
  }
  return snapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_ITEMS;
}

function commit(next: CartItem[]) {
  snapshot = next;
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // Ignore storage quota / privacy errors.
  }
  listeners.forEach((listener) => listener());
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, readSnapshot, getServerSnapshot);

  const addItem = (input: AddItemInput, quantity = 1) => {
    const current = readSnapshot();
    const key = itemKey(input.id, input.size);
    const existing = current.find(
      (item) => itemKey(item.id, item.size) === key,
    );
    if (existing) {
      commit(
        current.map((item) =>
          itemKey(item.id, item.size) === key
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        ),
      );
    } else {
      commit([...current, { ...input, quantity }]);
    }
  };

  const updateQuantity = (
    id: number,
    size: string | undefined,
    quantity: number,
  ) => {
    commit(
      readSnapshot().flatMap((item) => {
        if (itemKey(item.id, item.size) !== itemKey(id, size)) return [item];
        if (quantity <= 0) return [];
        return [{ ...item, quantity }];
      }),
    );
  };

  const removeItem = (id: number, size?: string) => {
    commit(
      readSnapshot().filter(
        (item) => itemKey(item.id, item.size) !== itemKey(id, size),
      ),
    );
  };

  const clearCart = () => commit([]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((total, item) => total + item.quantity, 0),
      subtotal: items.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      ),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside a CartProvider");
  }
  return context;
}
