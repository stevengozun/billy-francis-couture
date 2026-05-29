"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS, byCategory, categoryCount } from "@/lib/data/products";
import type { CategoryOrAll } from "@/lib/types";
import { ProductCard } from "@/components/product/product-card";

export function AllProducts() {
  const [cat, setCat] = useState<CategoryOrAll>("All");

  const list = useMemo(() => byCategory(cat), [cat]);
  const total = PRODUCTS.length;

  return (
    <section className="py-[clamp(72px,10vw,128px)]" id="products">
      <div className="container-page">
        <header className="grid grid-cols-1 sm:grid-cols-[1fr_auto] items-end gap-6 mb-14">
          <div>
            <div className="sec-eyebrow">
              <span className="num">04 / The Edit</span>
              <hr />
            </div>
            <h2 className="sec-title">Browse everything.</h2>
          </div>
          <div className="eyebrow self-end">
            {list.length} {list.length === 1 ? "piece" : "pieces"} in collection — {total} total
          </div>
        </header>

        <div className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-[var(--line)]" role="tablist">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={c === cat}
              className={`filter-tab ${c === cat ? "is-active" : ""}`}
              onClick={() => setCat(c)}
            >
              {c} <span className="count">{categoryCount(c)}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-[18px] gap-y-[24px]">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
