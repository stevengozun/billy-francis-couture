"use client";

import { useSyncExternalStore } from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  variant?: string;
  qty: number;
  image?: string;
};

type CartState = {
  items: CartItem[];
};

const STORAGE_KEY = "bfc.cart.v1";

function loadInitial(): CartState {
  if (typeof window === "undefined") return { items: [] };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [] };
    const parsed = JSON.parse(raw) as CartState;
    if (!Array.isArray(parsed.items)) return { items: [] };
    return parsed;
  } catch {
    return { items: [] };
  }
}

let state: CartState = { items: [] };
let initialized = false;
const listeners = new Set<() => void>();
const serverSnapshot: CartState = { items: [] };

function ensureInit() {
  if (!initialized && typeof window !== "undefined") {
    state = loadInitial();
    initialized = true;
  }
}

function emit() {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
  for (const fn of listeners) fn();
}

function subscribe(fn: () => void) {
  ensureInit();
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function getSnapshot(): CartState {
  ensureInit();
  return state;
}

function getServerSnapshot(): CartState {
  return serverSnapshot;
}

function sameLine(a: CartItem, b: { id: string; variant?: string }) {
  return a.id === b.id && (a.variant ?? "") === (b.variant ?? "");
}

const actions = {
  addItem(item: CartItem) {
    const existing = state.items.find((i) => sameLine(i, item));
    if (existing) {
      state = {
        items: state.items.map((i) =>
          sameLine(i, item) ? { ...i, qty: i.qty + item.qty } : i,
        ),
      };
    } else {
      state = { items: [...state.items, item] };
    }
    emit();
  },
  setQty(id: string, variant: string | undefined, qty: number) {
    if (qty <= 0) return actions.removeItem(id, variant);
    state = {
      items: state.items.map((i) =>
        sameLine(i, { id, variant }) ? { ...i, qty } : i,
      ),
    };
    emit();
  },
  removeItem(id: string, variant?: string) {
    state = { items: state.items.filter((i) => !sameLine(i, { id, variant })) };
    emit();
  },
  clear() {
    state = { items: [] };
    emit();
  },
};

type Selected<T> = (s: CartState & typeof actions) => T;

export function useCart<T>(selector: Selected<T>): T {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return selector({ ...snap, ...actions });
}

export const cartActions = actions;

export function cartTotalCentavos(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + Math.round(i.price * 100) * i.qty, 0);
}
