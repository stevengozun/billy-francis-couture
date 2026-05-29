import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { markOrderPaid, markOrderFailed } from "@/server/models/order.model";

// PayMongo signature format: t=<timestamp>,te=<test_sig>,li=<live_sig>
function verifyPayMongoSignature(rawBody: string, header: string | null, secret: string): boolean {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=")));
  const t = parts["t"];
  const live = parts["li"] ?? parts["te"];
  if (!t || !live) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${t}.${rawBody}`).digest("hex");
  try {
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(live));
  } catch {
    return false;
  }
}

export const paymentsController = {
  webhook: async (req: Request): Promise<Response> => {
    const secret = process.env.PAYMONGO_WEBHOOK_SECRET;
    if (!secret) {
      return NextResponse.json({ error: "Webhook secret not configured" }, { status: 500 });
    }
    const raw = await req.text();
    if (!verifyPayMongoSignature(raw, req.headers.get("paymongo-signature"), secret)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }
    const event = JSON.parse(raw) as {
      data: { attributes: { type: string; data: { attributes: any } } };
    };
    const type = event.data.attributes.type;
    const attrs = event.data.attributes.data.attributes;

    if (type === "checkout_session.payment.paid" || type === "payment.paid") {
      const ref: string | undefined = attrs.reference_number ?? attrs.metadata?.order_id;
      if (ref) await markOrderPaid(ref);
    } else if (type === "payment.failed") {
      const ref: string | undefined = attrs.reference_number;
      if (ref) await markOrderFailed(ref);
    }

    return NextResponse.json({ received: true });
  },
};
