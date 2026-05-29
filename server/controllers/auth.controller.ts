import { createClient } from "@supabase/supabase-js";
import { asyncHandler } from "@/server/utils/async-handler";
import { badRequest, serverError, unauthorized } from "@/server/utils/api-error";
import { validateCredentials } from "@/server/middleware/validate.middleware";
import { getSupabaseAdmin } from "@/server/config/supabase";

function browserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anon) return null;
  return createClient(url, anon, { auth: { persistSession: false } });
}

export const authController = {
  register: asyncHandler(async (req) => {
    const admin = getSupabaseAdmin();
    if (!admin) throw serverError("Auth not configured");
    const { email, password, name } = validateCredentials(await req.json().catch(() => ({})));
    const { data, error } = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: false,
      user_metadata: { name },
    });
    if (error) throw badRequest(error.message);
    return { userId: data.user?.id };
  }),

  login: asyncHandler(async (req) => {
    const supabase = browserClient();
    if (!supabase) throw serverError("Auth not configured");
    const { email, password } = validateCredentials(await req.json().catch(() => ({})));
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.session) throw unauthorized(error?.message ?? "Login failed");
    return {
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      user: { id: data.user.id, email: data.user.email },
    };
  }),

  me: asyncHandler(async (req) => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !anon) throw serverError("Auth not configured");

    const bearer = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
    if (!bearer) throw unauthorized();

    const supabase = createClient(url, anon, {
      global: { headers: { Authorization: `Bearer ${bearer}` } },
      auth: { persistSession: false },
    });
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw unauthorized();
    return {
      user: {
        id: data.user.id,
        email: data.user.email,
        metadata: data.user.user_metadata,
      },
    };
  }),
};
