"use client";

import { useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data/products";
import { peso } from "@/lib/utils/format";
import { ProductModal } from "@/components/product/product-modal";
import type { Product } from "@/lib/types";

export function VeilSpotlight() {
  const veils = PRODUCTS.filter((p) => p.cat === "Veils");
  const [active, setActive] = useState<Product | null>(null);

  return (
    <section className="spotlight" id="veils">
      <div className="container-page grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-20 items-center relative">
        <div>
          <div className="sec-eyebrow">
            <span className="num">03 / The Veil Edit</span>
            <hr />
          </div>
          <h2 className="font-display italic text-[clamp(40px,5.4vw,64px)] leading-[1.04] mb-6 text-[var(--ink)]">
            Every veil is <em>tied by hand.</em>
          </h2>
          <p className="max-w-[480px] text-[var(--body)]">
            Each ribbon tied with precision, each bead placed with care — our veils are made for first communions, debuts, civil ceremonies and the quiet days you want to feel a little more bridal. From a simple plain ribbon to a flowing cathedral length, every piece is sewn one by one in our small Manila atelier.
          </p>
          <div className="flex gap-[14px] flex-wrap mt-8">
            <Link className="btn btn-primary" href="/shop?cat=Veils">Explore All Veils</Link>
            <a className="btn-ghost" href="#about">
              Read our story <span className="arrow">→</span>
            </a>
          </div>
        </div>

        <div className="bg-white/60 border border-[var(--line)] rounded-[14px] py-2 px-1 backdrop-blur-sm">
          {veils.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setActive(v)}
              className="veil-row"
            >
              <div className="vth" aria-hidden="true">
                {v.image && (
                  <img
                    src={v.image}
                    alt=""
                    loading="lazy"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                  />
                )}
              </div>
              <div className="vinfo">
                <h4>{v.name.replace(/^Handmade\s/i, "")}</h4>
                <small>
                  {v.badges?.includes("premium") ? "Premium · Cathedral length" : "Handmade · Manila"}
                </small>
              </div>
              <div className="vprice">{peso(v.price)}</div>
            </button>
          ))}
        </div>
      </div>
      {active && <ProductModal product={active} onClose={() => setActive(null)} />}
    </section>
  );
}
