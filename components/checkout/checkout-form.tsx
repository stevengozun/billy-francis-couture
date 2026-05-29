"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/store/cart-store";
import { peso } from "@/lib/utils/format";
import { api } from "@/lib/services/api";

const FREE_SHIP_THRESHOLD = 500;

type Method = "card" | "gcash" | "maya" | "bank";

const METHODS: { value: Method; label: string; sub: string }[] = [
  { value: "card", label: "Debit / Credit Card", sub: "Visa · Mastercard · JCB" },
  { value: "gcash", label: "GCash", sub: "Pay with your GCash wallet" },
  { value: "maya", label: "Maya", sub: "Pay with your Maya wallet" },
  { value: "bank", label: "Bank Account", sub: "BPI · BDO · UnionBank · Online banking" },
];

export function CheckoutForm() {
  const router = useRouter();
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal >= FREE_SHIP_THRESHOLD || subtotal === 0 ? 0 : 80;
  const total = subtotal + shipping;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [province, setProvince] = useState("");
  const [postal, setPostal] = useState("");
  const [method, setMethod] = useState<Method>("gcash");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await api.orders.create({
        items,
        contact: { name, email, phone },
        shipping: { line1, city, province, postal },
        method,
      });
      if (res.checkoutUrl) {
        clear();
        window.location.href = res.checkoutUrl;
        return;
      }
      clear();
      router.push(`/checkout/success?order=${encodeURIComponent(res.orderId)}`);
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong placing your order.");
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <section className="py-[clamp(40px,6vw,72px)]">
        <div className="container-page py-20 text-center">
          <p className="font-display italic text-[26px] text-[var(--ink)]">Your cart is empty.</p>
          <Link href="/shop" className="btn btn-primary mt-6 inline-flex">Browse the shop</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-[clamp(40px,6vw,72px)]">
      <div className="container-page">
        <header className="mb-10">
          <div className="sec-eyebrow">
            <span className="num">Checkout</span>
            <hr />
          </div>
          <h1 className="sec-title">Almost there.</h1>
        </header>

        <form onSubmit={onSubmit} className="grid lg:grid-cols-[1.6fr_1fr] gap-12 items-start">
          <div className="grid gap-10">
            <Fieldset legend="Contact">
              <Field label="Full name" value={name} onChange={setName} required autoComplete="name" />
              <Field label="Email" type="email" value={email} onChange={setEmail} required autoComplete="email" />
              <Field label="Phone (PH)" value={phone} onChange={setPhone} required autoComplete="tel" placeholder="09xx xxx xxxx" />
            </Fieldset>

            <Fieldset legend="Shipping address">
              <Field label="Street address" value={line1} onChange={setLine1} required autoComplete="address-line1" />
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="City" value={city} onChange={setCity} required autoComplete="address-level2" />
                <Field label="Province" value={province} onChange={setProvince} required autoComplete="address-level1" />
              </div>
              <Field label="Postal code" value={postal} onChange={setPostal} required autoComplete="postal-code" />
            </Fieldset>

            <Fieldset legend="Payment method">
              <div className="grid gap-3">
                {METHODS.map((m) => (
                  <label
                    key={m.value}
                    className={`flex items-center gap-4 border rounded-[12px] p-4 cursor-pointer transition-colors ${
                      method === m.value
                        ? "border-[var(--gold-deep)] bg-[var(--ivory-2)]"
                        : "border-[var(--line)] hover:border-[var(--ink)]/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="method"
                      value={m.value}
                      checked={method === m.value}
                      onChange={() => setMethod(m.value)}
                      className="accent-[var(--gold-deep)]"
                    />
                    <span>
                      <span className="block font-ui font-medium text-[14px] text-[var(--ink)]">{m.label}</span>
                      <span className="block font-ui text-[12px] text-[var(--muted)] mt-0.5">{m.sub}</span>
                    </span>
                  </label>
                ))}
              </div>
            </Fieldset>

            {error && (
              <div className="text-[13px] text-red-700 bg-red-50 border border-red-200 rounded-[10px] p-3">
                {error}
              </div>
            )}
          </div>

          <aside className="bg-[var(--ivory-2)] rounded-[18px] p-7 h-fit border border-[var(--line)] sticky top-[110px]">
            <h2 className="font-display italic text-[22px] mb-5 text-[var(--ink)]">Your order</h2>
            <ul className="grid gap-4 mb-5">
              {items.map((i) => (
                <li key={`${i.id}:${i.variant ?? ""}`} className="flex items-center gap-3 text-[13px]">
                  <div className="relative w-[56px] h-[56px] flex-none rounded-[10px] overflow-hidden bg-white border border-[var(--line)]">
                    {i.image ? (
                      <img
                        src={i.image}
                        alt={i.name}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 grid place-items-center font-display italic text-[22px] text-[var(--gold-deep)]">
                        {i.name.charAt(0)}
                      </div>
                    )}
                    <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-[20px] px-1.5 grid place-items-center rounded-full bg-[var(--ink)] text-white font-ui text-[11px]">
                      {i.qty}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-ui text-[13px] text-[var(--ink)] truncate">{i.name}</div>
                    {i.variant && (
                      <div className="font-ui text-[11px] text-[var(--muted)] mt-0.5 truncate">{i.variant}</div>
                    )}
                  </div>
                  <span className="font-ui text-[var(--ink)] flex-none">{peso(i.price * i.qty)}</span>
                </li>
              ))}
            </ul>
            <hr className="border-[var(--line)]" />
            <dl className="grid gap-2 mt-4 text-[13px]">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{peso(subtotal)}</dd></div>
              <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Free" : peso(shipping)}</dd></div>
            </dl>
            <hr className="my-4 border-[var(--line)]" />
            <div className="flex items-baseline justify-between">
              <span className="font-ui text-[12px] tracking-[0.18em] uppercase">Total</span>
              <span className="font-display italic text-[26px] text-[var(--ink)]">{peso(total)}</span>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary w-full justify-center mt-6 disabled:opacity-60"
            >
              {submitting ? "Placing order…" : `Pay ${peso(total)}`}
            </button>
            <p className="mt-3 font-ui text-[11px] text-[var(--muted)] text-center">
              Secure checkout · You will be redirected to complete payment.
            </p>
          </aside>
        </form>
      </div>
    </section>
  );
}

function Fieldset({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset className="grid gap-4">
      <legend className="font-ui text-[11px] tracking-[0.22em] uppercase text-[var(--muted)] mb-1">{legend}</legend>
      {children}
    </fieldset>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  autoComplete,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <label className="grid gap-1.5">
      <span className="font-ui text-[12px] tracking-[0.06em] uppercase text-[var(--muted)]">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="bg-white border border-[var(--line)] rounded-[10px] px-4 py-3 font-body text-[14px] text-[var(--ink)] focus:outline-none focus:border-[var(--gold-deep)] focus:ring-2 focus:ring-[var(--gold-deep)]/20 transition-colors"
      />
    </label>
  );
}
