import { badRequest } from "@/server/utils/api-error";

export type OrderPayload = {
  items: { id: string; name: string; price: number; qty: number; variant?: string }[];
  contact: { name: string; email: string; phone: string };
  shipping: { line1: string; city: string; province: string; postal: string };
  method: "card" | "gcash" | "maya" | "bank";
};

const METHODS = ["card", "gcash", "maya", "bank"] as const;

export function validateOrderPayload(body: any): OrderPayload {
  if (!body || typeof body !== "object") throw badRequest("Body must be an object");
  if (!Array.isArray(body.items) || body.items.length === 0) throw badRequest("Items required");
  for (const i of body.items) {
    if (typeof i.id !== "string" || typeof i.name !== "string") throw badRequest("Invalid item");
    if (typeof i.price !== "number" || typeof i.qty !== "number" || i.qty <= 0) {
      throw badRequest("Invalid item price/qty");
    }
  }
  const c = body.contact;
  if (!c?.name || !c?.email || !c?.phone) throw badRequest("Contact incomplete");
  if (!/^\S+@\S+\.\S+$/.test(c.email)) throw badRequest("Invalid email");
  const s = body.shipping;
  if (!s?.line1 || !s?.city || !s?.province || !s?.postal) throw badRequest("Shipping incomplete");
  if (!METHODS.includes(body.method)) throw badRequest("Invalid payment method");
  return body as OrderPayload;
}

export function validateCredentials(body: any): { email: string; password: string; name?: string } {
  if (!body?.email || !body?.password) throw badRequest("Email and password required");
  if (!/^\S+@\S+\.\S+$/.test(body.email)) throw badRequest("Invalid email");
  return body;
}
