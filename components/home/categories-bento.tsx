import Link from "next/link";

export function CategoriesBento() {
  return (
    <section className="py-[clamp(72px,10vw,128px)]" id="categories">
      <div className="container-page">
        <header className="grid grid-cols-1 sm:grid-cols-[1fr_auto] items-end gap-6 mb-14">
          <div>
            <div className="sec-eyebrow">
              <span className="num">01 / Atelier</span>
              <hr />
            </div>
            <h2 className="sec-title">A small house of <em>quiet luxuries.</em></h2>
          </div>
          <Link className="btn-ghost" href="/shop">
            See all categories <span className="arrow">→</span>
          </Link>
        </header>

        <div className="bento">
          <article className="bento-cell large" tabIndex={0}>
            <div className="deco deco-veil" />
            <span className="tag">Star Category</span>
            <div className="body">
              <span className="cat-label">Handmade Veils</span>
              <h3>For the moments<br />you'll remember.</h3>
              <span className="count">7 styles — from ribbon to cathedral</span>
              <Link className="explore" href="/shop?cat=Veils">Explore Veils →</Link>
            </div>
          </article>

          <article id="scarves" className="bento-cell medium scroll-mt-24" tabIndex={0}>
            <div className="deco deco-scarf" />
            <span className="tag">Bestseller · 50 sold</span>
            <div className="body">
              <span className="cat-label">Silk Scarves</span>
              <h3>Twelve quiet colors.</h3>
              <span className="count">4 styles · 12+ shades</span>
              <Link className="explore" href="/shop?cat=Scarves">Shop Scarves →</Link>
            </div>
          </article>

          <article className="bento-cell small --peach" tabIndex={0}>
            <div className="body">
              <span className="cat-label">Hair</span>
              <h3>Hair accessories</h3>
              <span className="count">2 pieces</span>
              <Link className="explore" href="/shop?cat=Accessories">Browse →</Link>
            </div>
          </article>

          <article className="bento-cell small --noir" tabIndex={0}>
            <div className="body">
              <span className="cat-label">Collector</span>
              <h3>Articulated dolls</h3>
              <span className="count">2 pieces — 9 hair variants</span>
              <Link className="explore" href="/shop?cat=Dolls">Browse →</Link>
            </div>
          </article>

          <article className="bento-cell small --sage" tabIndex={0}>
            <div className="body">
              <span className="cat-label">Lifestyle</span>
              <h3>Home &amp; away</h3>
              <span className="count">5 pieces · everyday goods</span>
              <Link className="explore" href="/shop?cat=Lifestyle">Browse →</Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
