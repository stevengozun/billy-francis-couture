// Seed Supabase `products` table from lib/products.ts.
// Usage:
//   1. npm i tsx           (one-time, dev tool to load TS)
//   2. node --import tsx supabase/seed-products.mjs
// or run via npm script: `npm run seed`
//
// Requires .env.local with NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.

import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { PRODUCTS } from "../lib/data/products.ts";

// Tiny .env.local loader (no extra deps)
try {
  const env = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
  for (const line of env.split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^"|"$/g, "");
  }
} catch {
  /* fine — assume env is already set */
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, { auth: { persistSession: false } });

const rows = PRODUCTS.map((p) => ({
  id: p.id,
  name: p.name,
  price: p.price,
  price_suffix: p.priceSuffix ?? null,
  cat: p.cat,
  bg: p.bg,
  deco: p.deco ?? null,
  badges: p.badges ?? [],
  sold: p.sold,
  initial: p.initial,
  variants: p.variants ?? null,
  active: true,
}));

const { error } = await supabase.from("products").upsert(rows, { onConflict: "id" });
if (error) {
  console.error("Seed failed:", error);
  process.exit(1);
}
console.log(`Seeded ${rows.length} products.`);
