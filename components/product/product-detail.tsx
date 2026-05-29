"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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

export function ProductDetail({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [variant, setVariant] = useState<string | undefined>(
    product.variants?.[0]?.name,
  );
  const [imgFailed, setImgFailed] = useState(false);
  const addItem = useCart((s) => s.addItem);
  const router = useRouter();
  const total = peso(product.price * qty);

  const activeVariant = useMemo(
    () => product.variants?.find((v) => v.name === variant),
    [product.variants, variant],
  );

  useEffect(() => {
    setImgFailed(false);
  }, [activeVariant?.image, product.image]);

  const heroImage = activeVariant?.image ?? product.image;
  const showImage = !!heroImage && !imgFailed;

  function handleAddAndCheckout(redirect: boolean) {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      variant,
      qty,
      image: heroImage,
    });
    if (redirect) router.push("/checkout");
  }

  return (
    <section className="py-[clamp(40px,6vw,72px)]">
      <div className="container-page">
        <nav className="mb-6 font-ui text-[12px] tracking-[0.06em] uppercase text-[var(--muted)]">
          <Link href="/" className="hover:text-[var(--ink)]">Home</Link>
          <span className="mx-2">·</span>
          <Link href="/shop" className="hover:text-[var(--ink)]">Shop</Link>
          <span className="mx-2">·</span>
          <Link href={`/shop?cat=${product.cat}`} className="hover:text-[var(--ink)]">{product.cat}</Link>
        </nav>

        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-16 items-start">
          <div className={`card-media aspect-square rounded-[18px] ${product.bg} ${showImage ? "has-image" : ""}`}>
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

          <div className="flex flex-col gap-5">
            <div className="font-ui text-[11px] tracking-[0.22em] uppercase text-[var(--muted)]">
              {product.cat}{product.sold > 0 ? ` · ${product.sold} sold` : " · New arrival"}
            </div>
            <h1 className="font-display italic font-medium text-[32px] sm:text-[40px] leading-tight text-[var(--ink)]">
              {product.name}
            </h1>
            <div className="font-ui font-medium text-[var(--gold-deep)] text-[28px]">
              {peso(product.price)}{product.priceSuffix ?? ""}
            </div>
            <p className="text-[15px] text-[var(--body)] leading-[1.7] max-w-[55ch]">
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
                onClick={() => handleAddAndCheckout(false)}
                className="btn btn-outline"
              >
                Add to cart
              </button>
              <button
                type="button"
                onClick={() => handleAddAndCheckout(true)}
                className="btn btn-primary flex-1 justify-center"
              >
                Buy now · <span className="ml-1">{total}</span>
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-2 mt-4 pt-5 border-t border-[var(--line)] text-[12px] text-[var(--body)] font-ui">
              <span className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 7h11v9H3z" /><path d="M14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></svg>
                Free shipping ₱500+
              </span>
              <span className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18" /></svg>
                Card · GCash · Maya · Bank
              </span>
              <span className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 3 4 7v6c0 4.5 3.5 7.5 8 8 4.5-.5 8-3.5 8-8V7l-8-4z" /></svg>
                Buyer protection
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
