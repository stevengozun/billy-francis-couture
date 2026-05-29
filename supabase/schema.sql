-- Billy Francis Couture — Supabase schema
-- Paste into Supabase → SQL Editor → New Query → Run.
-- Idempotent: safe to re-run.

create extension if not exists "pgcrypto";

-- ─── Products ──────────────────────────────────────────────────────────────
create table if not exists public.products (
  id              text primary key,
  name            text not null,
  price           numeric(10,2) not null,
  price_suffix    text,
  cat             text not null check (cat in ('Veils','Scarves','Accessories','Dolls','Lifestyle')),
  bg              text not null,
  deco            text,
  badges          text[] default '{}',
  sold            integer not null default 0,
  initial         text not null,
  variants        jsonb,
  active          boolean not null default true,
  created_at      timestamptz not null default now()
);

create index if not exists products_cat_idx on public.products(cat);
create index if not exists products_active_idx on public.products(active);

-- ─── Profiles (user metadata extends auth.users) ───────────────────────────
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  name         text,
  phone        text,
  created_at   timestamptz not null default now()
);

-- ─── Orders ────────────────────────────────────────────────────────────────
create table if not exists public.orders (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid references auth.users(id) on delete set null,
  status              text not null default 'pending'
                        check (status in ('pending','paid','failed','shipped','delivered','cancelled')),
  method              text not null check (method in ('card','gcash','maya','bank')),
  contact_name        text not null,
  contact_email       text not null,
  contact_phone       text not null,
  ship_line1          text not null,
  ship_city           text not null,
  ship_province       text not null,
  ship_postal         text not null,
  subtotal_centavos   integer not null,
  shipping_centavos   integer not null,
  total_centavos      integer not null,
  paid_at             timestamptz,
  created_at          timestamptz not null default now()
);

create index if not exists orders_user_idx on public.orders(user_id);
create index if not exists orders_status_idx on public.orders(status);

create table if not exists public.order_items (
  id                  bigserial primary key,
  order_id            uuid not null references public.orders(id) on delete cascade,
  product_id          text not null,
  name                text not null,
  variant             text,
  unit_price_centavos integer not null,
  qty                 integer not null
);

create index if not exists order_items_order_idx on public.order_items(order_id);

-- ─── Row Level Security ────────────────────────────────────────────────────
alter table public.products    enable row level security;
alter table public.profiles    enable row level security;
alter table public.orders      enable row level security;
alter table public.order_items enable row level security;

-- Products: world-readable when active. Writes go through the service role.
drop policy if exists "products are public" on public.products;
create policy "products are public"
  on public.products for select
  using (active = true);

-- Profiles: a user can read/update their own row.
drop policy if exists "profile self read"  on public.profiles;
drop policy if exists "profile self write" on public.profiles;
create policy "profile self read"  on public.profiles for select using (auth.uid() = id);
create policy "profile self write" on public.profiles for update using (auth.uid() = id);

-- Orders: only owner can read; inserts come from server route (service role bypasses RLS).
drop policy if exists "orders self read" on public.orders;
create policy "orders self read" on public.orders for select using (auth.uid() = user_id);

drop policy if exists "order items self read" on public.order_items;
create policy "order items self read" on public.order_items for select
  using (exists (select 1 from public.orders o where o.id = order_items.order_id and o.user_id = auth.uid()));

-- Auto-create a profile row when a new auth user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
