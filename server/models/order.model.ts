import { getSupabaseAdmin } from "@/server/config/supabase";

export type OrderRow = {
  id: string;
  status: "pending" | "paid" | "failed" | "shipped" | "delivered" | "cancelled";
  method: "card" | "gcash" | "maya" | "bank";
  contact_name: string;
  contact_email: string;
  contact_phone: string;
  ship_line1: string;
  ship_city: string;
  ship_province: string;
  ship_postal: string;
  subtotal_centavos: number;
  shipping_centavos: number;
  total_centavos: number;
};

export type OrderItemRow = {
  order_id: string;
  product_id: string;
  name: string;
  variant: string | null;
  unit_price_centavos: number;
  qty: number;
};

export async function insertOrder(row: OrderRow): Promise<string | null> {
  const admin = getSupabaseAdmin();
  if (!admin) return null;
  const { data, error } = await admin.from("orders").insert(row).select("id").single();
  if (error || !data) throw new Error(error?.message ?? "Failed to insert order");
  return data.id;
}

export async function insertOrderItems(rows: OrderItemRow[]): Promise<void> {
  const admin = getSupabaseAdmin();
  if (!admin) return;
  const { error } = await admin.from("order_items").insert(rows);
  if (error) throw new Error(error.message);
}

export async function markOrderPaid(orderId: string): Promise<void> {
  const admin = getSupabaseAdmin();
  if (!admin) return;
  await admin.from("orders").update({ status: "paid", paid_at: new Date().toISOString() }).eq("id", orderId);
}

export async function markOrderFailed(orderId: string): Promise<void> {
  const admin = getSupabaseAdmin();
  if (!admin) return;
  await admin.from("orders").update({ status: "failed" }).eq("id", orderId);
}
