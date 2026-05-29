"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES, PRODUCTS, byCategory, categoryCount } from "@/lib/data/products";
import type { CategoryOrAll, Product } from "@/lib/types";
import { peso } from "@/lib/utils/format";
import { ProductBadges } from "@/components/common/product-badges";

export function ShopGrid({ initialCategory }: { initialCategory: CategoryOrAll }) {
  const [cat, setCat] = useState<CategoryOrAll>(initialCategory);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const search = useSearchParams();

  useEffect(() => {
    const raw = search?.get("cat");
    const next: CategoryOrAll = (CATEGORIES as string[]).includes(raw ?? "")
      ? (raw as CategoryOrAll)
      : "All";
    setCat(next);
    setQuery(search?.get("q") ?? "");
  }, [search]);

  const list = useMemo(() => {
    const base = byCategory(cat);
    const needle = query.trim().toLowerCase();
    if (!needle) return base;
    return base.filter((p) => {
      if (p.name.toLowerCase().includes(needle)) return true;
      if (p.cat.toLowerCase().includes(needle)) return true;
      if (p.variants?.some((v) => v.name.toLowerCase().includes(needle))) return true;
      return false;
    });
  }, [cat, query]);
  const total = PRODUCTS.length;

  function pick(next: CategoryOrAll) {
    setCat(next);
    const params = new URLSearchParams(search?.toString());
    if (next === "All") params.delete("cat");
    else params.set("cat", next);
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  }

  function clearQuery() {
    setQuery("");
    const params = new URLSearchParams(search?.toString());
    params.delete("q");
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  }

  return (
    <section className="py-[clamp(56px,8vw,96px)]" id="products">
      <div className="container-page">
        <header className="grid grid-cols-1 sm:grid-cols-[1fr_auto] items-end gap-6 mb-12">
          <div>
            <div className="sec-eyebrow">
              <span className="num">Shop</span>
              <hr />
            </div>
            <h2 className="sec-title">Browse everything.</h2>
          </div>
          <div className="eyebrow self-end">
            {list.length} {list.length === 1 ? "piece" : "pieces"} — {total} total
          </div>
        </header>

        {query.trim() && (
          <div className="mb-6 flex items-center gap-3 flex-wrap">
            <span className="font-ui text-[11px] tracking-[0.22em] uppercase text-[var(--muted)]">
              Searching
            </span>
            <button
              type="button"
              onClick={clearQuery}
              className="filter-tab is-active inline-flex items-center gap-2"
              aria-label={`Clear search for ${query}`}
            >
              <span>&ldquo;{query}&rdquo;</span>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-[var(--line)]" role="tablist">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={c === cat}
              className={`filter-tab ${c === cat ? "is-active" : ""}`}
              onClick={() => pick(c)}
            >
              {c} <span className="count">{categoryCount(c)}</span>
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <div className="border border-dashed border-[var(--line)] rounded-[18px] py-16 px-6 text-center">
            <div className="font-display italic text-[28px] text-[var(--ink)] mb-2">
              Nothing matched &ldquo;{query}&rdquo;.
            </div>
            <div className="font-ui text-[13px] text-[var(--muted)] mb-6">
              Try a different word, or browse the full collection.
            </div>
            <button type="button" onClick={clearQuery} className="filter-tab">
              Show everything
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-[18px] gap-y-[24px]">
            {list.map((p) => (
              <ProductLinkCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProductLinkCard({ product }: { product: Product }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [hoverFailed, setHoverFailed] = useState(false);
  const hasImage = !!product.image && !imgFailed;
  const hasHover = !!product.imageHover && !hoverFailed;

  return (
    <Link
      href={`/shop/${product.id}`}
      className="text-left w-full flex flex-col group hover:-translate-y-1 transition-transform duration-200"
      aria-label={`${product.name} — ${peso(product.price)}${product.priceSuffix ?? ""}`}
    >
      <div className={`card-media ${product.bg} ${hasImage ? "has-image" : ""}`}>
        {!hasImage && (
          <div className="initial" aria-hidden="true">{product.initial}</div>
        )}
        {!hasImage && product.deco && (
          <div className={`deco deco-${product.deco}-card`} />
        )}
        {hasImage && (
          <>
            <img
              src={product.image}
              alt=""
              className="card-img card-img-primary"
              loading="lazy"
              onError={() => setImgFailed(true)}
            />
            {hasHover && (
              <img
                src={product.imageHover}
                alt=""
                className="card-img card-img-hover"
                loading="lazy"
                aria-hidden="true"
                onError={() => setHoverFailed(true)}
              />
            )}
          </>
        )}
        <div className="badges"><ProductBadges keys={product.badges} /></div>
      </div>

      <div className="mt-[14px] font-ui text-[10.5px] tracking-[0.22em] uppercase text-[var(--muted)]">
        {product.cat}
      </div>
      <div className="card-name">{product.name}</div>
      <div className="mt-[10px] flex items-center justify-between gap-[10px]">
        <span className="price text-[16px]">
          {peso(product.price)}{product.priceSuffix ?? ""}
        </span>
        <span className="font-ui text-[11px] text-[var(--muted)] tracking-[0.04em]">
          {product.sold > 0 ? `${product.sold} sold` : "New arrival"}
        </span>
      </div>

      {product.variants && product.variants.length > 0 && (
        <div className="flex items-center gap-[5px] mt-[10px]" aria-label="Available colours">
          {product.variants.slice(0, 8).map((v) => (
            <span
              key={v.name}
              className="inline-block w-3 h-3 rounded-full border border-black/20"
              style={{ background: v.color }}
              title={v.name}
            />
          ))}
          {product.variants.length > 8 && (
            <span className="font-ui text-[10.5px] text-[var(--muted)] ml-1">
              +{product.variants.length - 8}
            </span>
          )}
        </div>
      )}
    </Link>
  );
}
