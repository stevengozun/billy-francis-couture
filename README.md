# Billy Francis Couture

Next.js 14 (App Router) e-commerce — Home · Shop · PDP · Cart · Checkout, backed
by Supabase (Postgres + Auth + Storage) and PayMongo (cards, GCash, Maya, bank).

## Architecture

```
FRONTEND (Next.js App Router · React 18 · TypeScript · Tailwind)
  app/page.tsx              ← Home (hero, bestsellers, edit, story)
  app/shop/page.tsx         ← Shop (category filter)
  app/shop/[id]/page.tsx    ← Product Detail Page
  app/cart/page.tsx         ← Cart
  app/checkout/page.tsx     ← Checkout (contact + shipping + method)
  app/checkout/success/     ← Order confirmed
  components/site-header    ← Navbar + live cart count
  components/site-footer    ← Columns + accepted methods
  lib/cart-store.ts         ← STATE — useSyncExternalStore + localStorage
  lib/api.ts                ← API service layer (fetch wrappers)

BACKEND (Next.js Route Handlers — the Express layer)
  app/api/auth/{login,register,me}        ← Supabase Auth
  app/api/products[/[id]]                 ← Product CRUD (reads)
  app/api/orders                          ← Place order + create PayMongo session
  app/api/payments/webhook                ← PayMongo signed webhook
  lib/paymongo.ts                         ← PayMongo Checkout Sessions wrapper
  lib/supabase.ts                         ← Browser + admin clients

DATA
  Supabase Postgres → products, profiles, orders, order_items (RLS enabled)
  Supabase Auth     → JWT issued by Supabase
  Supabase Storage  → product images (when you upload them)

EXTERNAL
  PayMongo → cards · GCash · Maya · online banking
```

## Quick start

```bash
npm install
cp .env.local.example .env.local
npm run dev                  # http://localhost:3000
```

The app works **without** Supabase or PayMongo configured — it falls back to the
local products list and a fake "success" redirect so you can demo the flow.

## Connecting Supabase (free tier)

1. Create a project at <https://supabase.com>.
2. Copy `Project URL`, `anon key`, and `service_role key` into `.env.local`.
3. Open Supabase → **SQL Editor** → paste `supabase/schema.sql` → **Run**.
4. Seed the products table:

   ```bash
   npm i -D tsx
   npm run seed
   ```

## Connecting PayMongo

1. Sign up at <https://paymongo.com>.
2. Developers → API Keys → copy the **secret** key into `PAYMONGO_SECRET_KEY`.
3. Developers → Webhooks → create one pointed at
   `https://YOUR_DOMAIN/api/payments/webhook` with events
   `checkout_session.payment.paid`, `payment.paid`, `payment.failed`.
4. Copy the webhook secret into `PAYMONGO_WEBHOOK_SECRET`.

For local webhook testing use `ngrok http 3000`.

## Free deployment

- **Frontend + backend**: Vercel (Hobby, free).
- **DB / Auth / Storage**: Supabase free tier.
- **Payments**: PayMongo (no monthly fee — per-transaction only).
