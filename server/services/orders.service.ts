import { getProduct } from "@/lib/data/products";
import {
  insertOrder,
  insertOrderItems,
  type OrderItemRow,
  type OrderRow,
} from "@/server/models/order.model";
import { createPayMongoCheckout } from "@/server/services/paymongo.service";
import type { OrderPayload } from "@/server/middleware/validate.middleware";

const FREE_SHIP_THRESHOLD_CENTAVOS = 500 * 100;
const FLAT_SHIPPING_CENTAVOS = 80 * 100;

export type CreateOrderResult = { orderId: string; checkoutUrl: string };

/**
 * Re-prices the cart server-side using authoritative product data, persists
 * the order to Supabase (when configured), and creates a PayMongo Checkout
 * Session. Returns the order id and the URL to redirect the buyer to.
 */
export async function createOrder(
  payload: OrderPayload,
  origin: string,
): Promise<CreateOrderResult> {
  const lineItems: OrderItemRow[] = payload.items.map((i) => {
    const product = getProduct(i.id);
    const unitPrice = product?.price ?? i.price;
    return {
      order_id: "", // filled in after insert
      product_id: i.id,
      name: product?.name ?? i.name,
      variant: i.variant ?? null,
      unit_price_centavos: Math.round(unitPrice * 100),
      qty: i.qty,
    };
  });

  const subtotal = lineItems.reduce((s, i) => s + i.unit_price_centavos * i.qty, 0);
  const shipping = subtotal >= FREE_SHIP_THRESHOLD_CENTAVOS ? 0 : FLAT_SHIPPING_CENTAVOS;
  const total = subtotal + shipping;

  const orderId = crypto.randomUUID();
  const row: OrderRow = {
    id: orderId,
    status: "pending",
    method: payload.method,
    contact_name: payload.contact.name,
    contact_email: payload.contact.email,
    contact_phone: payload.contact.phone,
    ship_line1: payload.shipping.line1,
    ship_city: payload.shipping.city,
    ship_province: payload.shipping.province,
    ship_postal: payload.shipping.postal,
    subtotal_centavos: subtotal,
    shipping_centavos: shipping,
    total_centavos: total,
  };

  const persistedId = await insertOrder(row);
  const finalOrderId = persistedId ?? orderId;
  if (persistedId) {
    await insertOrderItems(lineItems.map((i) => ({ ...i, order_id: finalOrderId })));
  }

  const checkout = await createPayMongoCheckout({
    orderId: finalOrderId,
    method: payload.method,
    lineItems: lineItems.map((i) => ({
      name: i.name + (i.variant ? ` — ${i.variant}` : ""),
      amount: i.unit_price_centavos,
      quantity: i.qty,
    })),
    shippingCentavos: shipping,
    successUrl: `${origin}/checkout/success?order=${encodeURIComponent(finalOrderId)}`,
    cancelUrl: `${origin}/checkout`,
    customer: {
      name: payload.contact.name,
      email: payload.contact.email,
      phone: payload.contact.phone,
    },
  });

  return { orderId: finalOrderId, checkoutUrl: checkout.url };
}
