/**
 * PayMongo Checkout Sessions wrapper.
 * Docs: https://developers.paymongo.com/reference/the-checkout-session-object
 *
 * Configure in .env.local:
 *   PAYMONGO_SECRET_KEY=sk_test_xxx
 *   PAYMONGO_WEBHOOK_SECRET=whsk_xxx  (set after creating the webhook in PayMongo dashboard)
 *
 * In dev (no keys), this returns a stub URL pointing at the success page so the
 * UI flow can be tested end-to-end without a real account.
 */

type Method = "card" | "gcash" | "maya" | "bank";

const METHOD_MAP: Record<Method, string[]> = {
  card: ["card"],
  gcash: ["gcash"],
  maya: ["paymaya"],
  bank: ["dob", "dob_ubp", "brankas_bdo", "brankas_landbank", "brankas_metrobank"],
};

export type CheckoutLineItem = {
  name: string;
  /** in centavos */
  amount: number;
  quantity: number;
};

export type CreateCheckoutInput = {
  orderId: string;
  method: Method;
  lineItems: CheckoutLineItem[];
  /** in centavos, added as a separate line item if > 0 */
  shippingCentavos: number;
  successUrl: string;
  cancelUrl: string;
  customer: { name: string; email: string; phone: string };
};

export type CheckoutResult = { url: string; id: string };

export async function createPayMongoCheckout(input: CreateCheckoutInput): Promise<CheckoutResult> {
  const key = process.env.PAYMONGO_SECRET_KEY;
  if (!key) {
    // Dev fallback — pretend the user paid, send them straight to success.
    return { url: input.successUrl, id: `dev_${input.orderId}` };
  }

  const line_items = [
    ...input.lineItems.map((i) => ({
      currency: "PHP",
      name: i.name.slice(0, 120),
      amount: i.amount,
      quantity: i.quantity,
    })),
    ...(input.shippingCentavos > 0
      ? [{ currency: "PHP", name: "Shipping", amount: input.shippingCentavos, quantity: 1 }]
      : []),
  ];

  const body = {
    data: {
      attributes: {
        send_email_receipt: true,
        show_description: true,
        show_line_items: true,
        line_items,
        payment_method_types: METHOD_MAP[input.method],
        reference_number: input.orderId,
        success_url: input.successUrl,
        cancel_url: input.cancelUrl,
        billing: {
          name: input.customer.name,
          email: input.customer.email,
          phone: input.customer.phone,
        },
        description: `Billy Francis Couture — Order ${input.orderId}`,
      },
    },
  };

  const res = await fetch("https://api.paymongo.com/v1/checkout_sessions", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Basic ${Buffer.from(key + ":").toString("base64")}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`PayMongo error ${res.status}: ${detail}`);
  }

  const json = (await res.json()) as {
    data: { id: string; attributes: { checkout_url: string } };
  };
  return { url: json.data.attributes.checkout_url, id: json.data.id };
}
