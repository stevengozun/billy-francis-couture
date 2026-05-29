"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { peso } from "@/lib/utils/format";
import { useCart } from "@/lib/store/cart-store";
import { ProductBadges } from "@/components/common/product-badges";
import { VariantPicker } from "@/components/product/variant-picker";

function descriptionFor(p: Product): string {
  switch (p.cat) {
    case "Veils":
      return "Sewn one by one in our Manila atelier. Soft tulle finished with a hand-tied ribbon — designed to sit gently and travel beautifully. Allow 1–2 days for crafting before dispatch.";
    case "Scarves":
      return "Lightweight satin with a softly rolled hem. Wear it at the neck, in your hair, or tied to your handbag for a quiet finishing touch.";
    case "Dolls":
      return "Articulated collector doll with poseable joints and detailed hair styling. Comes carefully packed and ready to display.";
    case "Accessories":
      return "A small, considered piece made to be worn often. Quality materials, finished by hand.";
    default:
      return "A thoughtfully sourced piece — packed with care and shipped from Manila.";
  }
}

export function ProductModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const [qty, setQty] = useState(1);
  const [variant, setVariant] = useState<string | undefined>(
    product.variants?.[0]?.name,
  );
  const [added, setAdded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const addItem = useCart((s) => s.addItem);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const activeVariant = useMemo(
    () => product.variants?.find((v) => v.name === variant),
    [product.variants, variant],
  );

  // Reset image-error state whenever the active variant changes.
  useEffect(() => {
    setImgFailed(false);
  }, [activeVariant?.image, product.image]);

  const heroImage = activeVariant?.image ?? product.image;
  const showImage = !!heroImage && !imgFailed;

  const total = peso(product.price * qty);

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-8">
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-[rgba(26,26,26,0.42)] backdrop-blur-[2px]"
      />
      <div className="relative w-full max-w-[1080px] max-h-[92vh]">
        <button
          aria-label="Close"
          onClick={onClose}
          className="icon-btn z-20 bg-white shadow-[0_4px_14px_rgba(26,26,26,0.18)]"
          style={{ position: "absolute", top: "-14px", right: "-14px" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
        <div className="bg-[var(--ivory)] w-full max-h-[92vh] overflow-auto rounded-[18px] border border-[var(--line)] shadow-[0_30px_70px_rgba(26,26,26,0.18)]">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-0">
          <div className={`card-media !rounded-none lg:!rounded-l-[18px] lg:!rounded-r-none aspect-square ${product.bg} ${showImage ? "has-image" : ""}`}>
            {!showImage && (
              <>
                <div className="initial" aria-hidden="true">{product.initial}</div>
                {product.deco && <div className={`deco deco-${product.deco}-card`} />}
              </>
            )}
            {showImage && (
              <img
                src={heroImage}
                alt={product.name}
                className="card-img card-img-primary"
                onError={() => setImgFailed(true)}
              />
            )}
            <div className="absolute top-[18px] left-[18px] flex flex-col gap-[6px] z-[3]">
              <ProductBadges keys={product.badges} />
            </div>
          </div>

          <div className="p-6 sm:p-10 flex flex-col gap-5">
            <div className="font-ui text-[11px] tracking-[0.22em] uppercase text-[var(--muted)]">
              {product.cat}{product.sold > 0 ? ` · ${product.sold} sold` : " · New arrival"}
            </div>
            <h3 className="font-display italic font-medium text-[26px] sm:text-[34px] leading-tight text-[var(--ink)]">
              {product.name}
            </h3>
            <div className="font-ui font-medium text-[var(--gold-deep)] text-[24px] sm:text-[26px]">
              {peso(product.price)}{product.priceSuffix ?? ""}
            </div>
            <p className="text-[14px] text-[var(--body)] leading-[1.65] max-w-[50ch]">
              {descriptionFor(product)}
            </p>

            {product.variants && product.variants.length > 0 && (
              <VariantPicker
                label="Color"
                variants={product.variants}
                value={variant}
                onChange={setVariant}
              />
            )}

            <div className="flex items-center gap-3 flex-wrap mt-2">
              <div
                role="group"
                aria-label="Quantity"
                className="flex items-center border border-[var(--line)] rounded-full overflow-hidden"
              >
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-11 h-11 grid place-items-center hover:bg-[var(--ivory-2)]"
                  aria-label="Decrease"
                >−</button>
                <span className="min-w-[28px] text-center font-ui">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-11 h-11 grid place-items-center hover:bg-[var(--ivory-2)]"
                  aria-label="Increase"
                >+</button>
              </div>
              <button
                type="button"
                onClick={() => {
                  addItem({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    variant,
                    qty,
                    image: heroImage,
                  });
                  setAdded(true);
                  window.setTimeout(() => setAdded(false), 1600);
                }}
                className="btn btn-primary flex-1 justify-center"
                aria-label={`Add ${product.name} to cart`}
              >
                {added ? "Added to cart ✓" : <>Add to cart · <span className="ml-1">{total}</span></>}
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-2 mt-4 pt-5 border-t border-[var(--line)] text-[12px] text-[var(--body)] font-ui">
              <span className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 7h11v9H3z" /><path d="M14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></svg>
                Free shipping ₱500+
              </span>
              <span className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18" /></svg>
                Cash on Delivery
              </span>
              <span className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 3 4 7v6c0 4.5 3.5 7.5 8 8 4.5-.5 8-3.5 8-8V7l-8-4z" /></svg>
                Buyer protection
              </span>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
