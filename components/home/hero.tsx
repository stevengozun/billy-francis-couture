"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      root.current?.classList.add("is-loaded");
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section className="hero" id="home" ref={root}>
      <div className="hero-watermark" aria-hidden="true">couture</div>
      <div className="container-page hero-inner relative grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] items-center gap-10 lg:gap-24">
        <div>
          <div className="flex items-center gap-4 mb-8 reveal in-view">
            <span className="eyebrow">Est. 2024 · Manila</span>
            <span className="w-[6px] h-[6px] rounded-full bg-[var(--gold)]" aria-hidden="true" />
            <span className="eyebrow">Handcrafted in the Philippines</span>
          </div>
          <h1 className="display hero-headline">
            <span className="line reveal in-view" data-delay="1">Handcrafted</span>
            <span className="line reveal in-view" data-delay="2">
              with <span className="underline">heart.</span>
            </span>
          </h1>
          <p className="hero-sub reveal in-view" data-delay="3">
            Elegant handmade veils, silk scarves and considered accessories — sewn one by one in the Philippines, for the moments worth dressing up for.
          </p>
          <div className="flex gap-[14px] flex-wrap reveal in-view" data-delay="4">
            <Link className="btn btn-primary" href="/shop">
              Shop Now
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link className="btn btn-outline" href="/shop?cat=Veils">Explore the Veils</Link>
          </div>
        </div>

        <div className="hero-art reveal in-view" data-delay="2">
          <div className="hero-art-media" aria-hidden="true">
            <Image
              src="/hero-veil.jpg"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 520px, 100vw"
              className="hero-art-img"
            />
            <span className="hero-art-veil" aria-hidden="true" />
            <span className="hero-art-shimmer" aria-hidden="true" />
          </div>
          <div className="label">✦ Handmade in Manila</div>
          <div className="hero-chip --a" aria-hidden="true"><span className="swatch" /> 79 sold this season</div>
          <div className="hero-chip --b" aria-hidden="true">
            <span className="swatch" style={{ background: "var(--rose)" }} /> Bridal · Everyday
          </div>
        </div>
      </div>
    </section>
  );
}
