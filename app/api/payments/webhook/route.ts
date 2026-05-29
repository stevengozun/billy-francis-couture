import { paymentsController } from "@/server/controllers/payments.controller";

export const runtime = "nodejs";
export const POST = paymentsController.webhook;
