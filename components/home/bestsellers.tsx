import Link from "next/link";
import { BESTSELLER_IDS, getProduct } from "@/lib/data/products";
import { ProductCard } from "@/components/product/product-card";

export function Bestsellers() {
  const items = BESTSELLER_IDS.map((id) => getProduct(id)!).filter(Boolean);
  return (
    <section className="pb-[clamp(72px,10vw,128px)]" id="bestsellers">
      <div className="container-page">
        <header className="grid grid-cols-1 sm:grid-cols-[1fr_auto] items-end gap-6 mb-14">
          <div>
            <div className="sec-eyebrow">
              <span className="num">02 / Editor&apos;s Picks</span>
              <hr />
            </div>
            <h2 className="sec-title">Our most-loved <em>pieces.</em></h2>
          </div>
          <Link className="btn-ghost" href="/shop">
            Browse everything <span className="arrow">→</span>
          </Link>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[22px] gap-y-[28px]">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
