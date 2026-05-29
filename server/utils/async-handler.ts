import { NextResponse } from "next/server";
import { ApiError } from "./api-error";

type Ctx = { params: Record<string, string> };
type Handler = (req: Request, ctx: Ctx) => Promise<Response | NextResponse | unknown>;

/**
 * Wraps a route handler so any thrown ApiError becomes a JSON response with the
 * right status, and unknown errors become 500s. Plain Response returns pass through.
 */
export function asyncHandler(fn: Handler) {
  return async (req: Request, ctx: Ctx): Promise<Response> => {
    try {
      const out = await fn(req, ctx);
      if (out instanceof Response) return out;
      return NextResponse.json(out);
    } catch (err) {
      if (err instanceof ApiError) {
        return NextResponse.json(
          { error: err.message, ...(err.details ? { details: err.details } : {}) },
          { status: err.status },
        );
      }
      const msg = err instanceof Error ? err.message : "Internal error";
      return NextResponse.json({ error: msg }, { status: 500 });
    }
  };
}
