import { getSupabaseAdmin } from "@/server/config/supabase";
import { PRODUCTS, getProduct as getLocal } from "@/lib/data/products";
import type { Product } from "@/lib/types";

/** List all active products. Falls back to local fixtures when Supabase isn't configured. */
export async function listProducts(): Promise<Product[]> {
  const admin = getSupabaseAdmin();
  if (!admin) return PRODUCTS;
  const { data, error } = await admin
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as Product[];
}

/** Get one product by id. Falls back to local fixtures when Supabase isn't configured. */
export async function getProductById(id: string): Promise<Product | null> {
  const admin = getSupabaseAdmin();
  if (!admin) return getLocal(id) ?? null;
  const { data, error } = await admin.from("products").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return (data as Product | null) ?? null;
}
