"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart, type CartItem } from "@/lib/store/cart-store";
import { peso } from "@/lib/utils/format";

const FREE_SHIP_THRESHOLD = 500;

export function CartView() {
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const removeItem = useCart((s) => s.removeItem);
  const clear = useCart((s) => s.clear);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal >= FREE_SHIP_THRESHOLD || subtotal === 0 ? 0 : 80;
  const total = subtotal + shipping;

  return (
    <section className="py-[clamp(40px,6vw,72px)]">
      <div className="container-page">
        <header className="mb-10">
          <div className="sec-eyebrow">
            <span className="num">Cart</span>
            <hr />
          </div>
          <h1 className="sec-title">Your bag.</h1>
        </header>

        {items.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display italic text-[26px] text-[var(--ink)]">Your cart is empty.</p>
            <p className="mt-3 text-[14px] text-[var(--body)]">Discover handcrafted pieces from our atelier.</p>
            <Link href="/shop" className="btn btn-primary mt-6 inline-flex">Browse the shop</Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1.6fr_1fr] gap-8 lg:gap-12">
            <div className="border-t border-[var(--line)]">
              {items.map((i) => (
                <CartLine
                  key={`${i.id}:${i.variant ?? ""}`}
                  item={i}
                  onIncrement={() => setQty(i.id, i.variant, i.qty + 1)}
                  onDecrement={() => setQty(i.id, i.variant, i.qty - 1)}
                  onRemove={() => removeItem(i.id, i.variant)}
                />
              ))}

              <div className="pt-5 flex flex-wrap items-center justify-between gap-3">
                <Link href="/shop" className="font-ui text-[13px] underline underline-offset-2">
                  ← Continue shopping
                </Link>
                <button
                  onClick={clear}
                  className="font-ui text-[12px] text-[var(--muted)] hover:text-[var(--ink)] underline underline-offset-2"
                >
                  Clear cart
                </button>
              </div>
            </div>

            <aside className="bg-[var(--ivory-2)] rounded-[18px] p-5 sm:p-7 h-fit border border-[var(--line)]">
              <h2 className="font-display italic text-[22px] mb-5 text-[var(--ink)]">Order summary</h2>
              <dl className="grid gap-3 text-[14px]">
                <Row label="Subtotal" value={peso(subtotal)} />
                <Row
                  label="Shipping"
                  value={shipping === 0 ? "Free" : peso(shipping)}
                  hint={
                    subtotal < FREE_SHIP_THRESHOLD && subtotal > 0
                      ? `Add ${peso(FREE_SHIP_THRESHOLD - subtotal)} for free shipping`
                      : undefined
                  }
                />
              </dl>
              <hr className="my-5 border-[var(--line)]" />
              <div className="flex items-baseline justify-between">
                <span className="font-ui text-[12px] tracking-[0.18em] uppercase">Total</span>
                <span className="font-display italic text-[28px] text-[var(--ink)]">{peso(total)}</span>
              </div>
              <Link href="/checkout" className="btn btn-primary w-full justify-center mt-6">
                Checkout · {peso(total)}
              </Link>
              <p className="mt-4 font-ui text-[11.5px] text-[var(--muted)] text-center">
                Debit/Credit · GCash · Maya · Bank Account
              </p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

function CartLine({
  item,
  onIncrement,
  onDecrement,
  onRemove,
}: {
  item: CartItem;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = !!item.image && !imgFailed;

  return (
    <div className="grid grid-cols-[72px_1fr] sm:grid-cols-[88px_1fr] gap-4 sm:gap-5 py-5 sm:py-6 border-b border-[var(--line)]">
      <div className="relative w-[72px] h-[72px] sm:w-[88px] sm:h-[88px] rounded-[12px] overflow-hidden bg-[var(--ivory-2)] border border-[var(--line)]">
        {showImage ? (
          <img
            src={item.image}
            alt={item.name}
            className="absolute inset-0 w-full h-full object-cover"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center font-display italic text-[26px] sm:text-[28px] text-[var(--gold-deep)]">
            {item.name.charAt(0)}
          </div>
        )}
      </div>

      <div className="min-w-0 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
        <div className="flex-1 min-w-0">
          <div className="font-display italic text-[16px] sm:text-[18px] text-[var(--ink)] truncate">
            {item.name}
          </div>
          {item.variant && (
            <div className="mt-1 font-ui text-[11px] sm:text-[12px] tracking-[0.06em] uppercase text-[var(--muted)]">
              {item.variant}
            </div>
          )}
          <div className="mt-1.5 font-ui text-[13px] sm:text-[14px] text-[var(--gold-deep)]">
            {peso(item.price)}
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-5 flex-wrap">
          <div className="flex items-center border border-[var(--line)] rounded-full overflow-hidden bg-white">
            <button
              className="w-8 h-8 sm:w-9 sm:h-9 grid place-items-center hover:bg-[var(--ivory-2)]"
              onClick={onDecrement}
              aria-label="Decrease"
            >−</button>
            <span className="min-w-[24px] sm:min-w-[28px] text-center font-ui text-[14px]">
              {item.qty}
            </span>
            <button
              className="w-8 h-8 sm:w-9 sm:h-9 grid place-items-center hover:bg-[var(--ivory-2)]"
              onClick={onIncrement}
              aria-label="Increase"
            >+</button>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="text-right font-ui text-[14px] text-[var(--ink)] sm:w-[100px]">
              {peso(item.price * item.qty)}
            </div>
            <button
              onClick={onRemove}
              className="font-ui text-[12px] text-[var(--muted)] hover:text-[var(--ink)] underline underline-offset-2"
              aria-label={`Remove ${item.name}`}
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <dt className="text-[var(--body)]">{label}</dt>
        <dd className="font-ui text-[var(--ink)]">{value}</dd>
      </div>
      {hint && <div className="mt-1 font-ui text-[11.5px] text-[var(--muted)]">{hint}</div>}
    </div>
  );
}
