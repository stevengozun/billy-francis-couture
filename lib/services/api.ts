import type { Product } from "@/lib/types";
import type { CartItem } from "@/lib/store/cart-store";

async function jsonFetch<T>(input: string, init?: RequestInit): Promise<T> {
  const res = await fetch(input, {
    ...init,
    headers: { "content-type": "application/json", ...(init?.headers ?? {}) },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`${res.status} ${res.statusText}${text ? ` — ${text}` : ""}`);
  }
  return (await res.json()) as T;
}

export const api = {
  products: {
    list: () => jsonFetch<Product[]>("/api/products"),
    get: (id: string) => jsonFetch<Product>(`/api/products/${encodeURIComponent(id)}`),
  },
  orders: {
    create: (payload: {
      items: CartItem[];
      contact: { name: string; email: string; phone: string };
      shipping: { line1: string; city: string; province: string; postal: string };
      method: "card" | "gcash" | "maya" | "bank";
    }) =>
      jsonFetch<{ orderId: string; checkoutUrl: string }>("/api/orders", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
  },
};
