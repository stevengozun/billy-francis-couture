"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { peso } from "@/lib/utils/format";
import { ProductBadges } from "@/components/common/product-badges";
import { ProductModal } from "@/components/product/product-modal";

export function ProductCard({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [hoverFailed, setHoverFailed] = useState(false);

  const hasImage = !!product.image && !imgFailed;
  const hasHover = !!product.imageHover && !hoverFailed;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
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
      </button>

      {open && <ProductModal product={product} onClose={() => setOpen(false)} />}
    </>
  );
}
