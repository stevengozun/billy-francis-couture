import { asyncHandler } from "@/server/utils/async-handler";
import { validateOrderPayload } from "@/server/middleware/validate.middleware";
import { createOrder } from "@/server/services/orders.service";

export const ordersController = {
  create: asyncHandler(async (req) => {
    const body = await req.json().catch(() => null);
    const payload = validateOrderPayload(body);
    const origin = new URL(req.url).origin;
    return await createOrder(payload, origin);
  }),
};
