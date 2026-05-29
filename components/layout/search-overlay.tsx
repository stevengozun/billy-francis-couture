"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { PRODUCTS } from "@/lib/data/products";
import type { Product } from "@/lib/types";
import { peso } from "@/lib/utils/format";

function matches(p: Product, q: string): boolean {
  const needle = q.trim().toLowerCase();
  if (!needle) return false;
  if (p.name.toLowerCase().includes(needle)) return true;
  if (p.cat.toLowerCase().includes(needle)) return true;
  if (p.variants?.some((v) => v.name.toLowerCase().includes(needle))) return true;
  return false;
}

export function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

  const results = useMemo(() => {
    if (!q.trim()) return [];
    return PRODUCTS.filter((p) => matches(p, q)).slice(0, 12);
  }, [q]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const v = q.trim();
    if (!v) return;
    onClose();
    router.push(`/shop?q=${encodeURIComponent(v)}`);
  }

  return (
    <div
      aria-hidden={!open}
      role="dialog"
      aria-label="Search products"
      className={`fixed inset-0 z-[90] transition-opacity duration-200 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <button
        aria-label="Close search"
        onClick={onClose}
        className="absolute inset-0 bg-[rgba(26,26,26,0.42)] backdrop-blur-[3px]"
      />
      <div
        className={`absolute left-1/2 top-[14vh] -translate-x-1/2 w-[min(720px,calc(100vw-32px))] bg-[var(--ivory)] border border-[var(--line)] rounded-[18px] shadow-[0_30px_70px_-20px_rgba(26,26,26,0.25)] flex flex-col overflow-hidden transition-transform duration-200 ${
          open ? "translate-y-0" : "-translate-y-3"
        }`}
      >
        <form onSubmit={submit} className="flex items-center gap-3 px-5 py-4 border-b border-[var(--line)]">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="text-[var(--muted)] shrink-0"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search veils, scarves, accessories…"
            className="flex-1 bg-transparent outline-none font-display text-[22px] md:text-[26px] text-[var(--ink)] placeholder:text-[var(--muted)]"
            aria-label="Search the collection"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="icon-btn shrink-0"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </form>

        <div className="max-h-[58vh] overflow-y-auto">
          {q.trim() === "" ? (
            <div className="px-5 py-6 font-ui text-[12px] tracking-[0.12em] uppercase text-[var(--muted)]">
              Start typing to see matching pieces.
            </div>
          ) : results.length === 0 ? (
            <div className="px-5 py-6 font-ui text-[13px] text-[var(--muted)]">
              No matches for &ldquo;{q}&rdquo;. Try a category like &ldquo;veil&rdquo; or &ldquo;scarf&rdquo;.
            </div>
          ) : (
            <ul className="divide-y divide-[var(--line)]">
              {results.map((p) => (
                <li key={p.id}>
                  <NextLink
                    href={`/shop/${p.id}`}
                    onClick={onClose}
                    className="flex items-center gap-4 px-5 py-3 hover:bg-[var(--pink-2)] transition-colors"
                  >
                    <div className={`w-12 h-12 rounded-md overflow-hidden grid place-items-center ${p.bg} shrink-0`}>
                      {p.image ? (
                        <img src={p.image} alt="" className="w-full h-full object-cover" loading="lazy" />
                      ) : (
                        <span className="font-display text-[18px] text-[var(--ink)]/70">{p.initial}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-ui text-[10px] tracking-[0.22em] uppercase text-[var(--muted)]">
                        {p.cat}
                      </div>
                      <div className="font-display text-[18px] leading-tight text-[var(--ink)] truncate">
                        {p.name}
                      </div>
                    </div>
                    <div className="font-ui text-[13px] text-[var(--ink)] shrink-0">
                      {peso(p.price)}{p.priceSuffix ?? ""}
                    </div>
                  </NextLink>
                </li>
              ))}
            </ul>
          )}
        </div>

        {q.trim() && results.length > 0 && (
          <button
            type="button"
            onClick={(e) => submit(e as unknown as React.FormEvent)}
            className="border-t border-[var(--line)] px-5 py-3 font-ui text-[11px] tracking-[0.22em] uppercase text-[var(--ink)] hover:bg-[var(--pink-2)] transition-colors text-left"
          >
            See all results for &ldquo;{q}&rdquo; →
          </button>
        )}
      </div>
    </div>
  );
}
