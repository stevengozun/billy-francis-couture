# Product Images

Drop product photos here using the filenames below. Everything is referenced from `lib/data/products.ts`.

If a file is missing, the card cleanly falls back to the existing gradient + initial placeholder, so you can roll images in product-by-product.

## Naming convention

```
{id}-main.jpg      ← primary product photo
{id}-hover.jpg     ← second photo shown on card hover (optional)
{id}-{slug}.jpg    ← per-variant photo (slug = lowercase name, spaces → dashes)
```

Use `.jpg` (or `.webp` / `.png` — just match the extension in `products.ts`). Keep them ~1000×1000 for crisp display on retina.

## Filename list

### Veils

- `v1-main.jpg`, `v1-hover.jpg` — Handmade Beaded Ribbon Veil
- `v2-main.jpg`, `v2-hover.jpg` — Handmade Plain Ribbon Veil
- `v3-main.jpg`, `v3-hover.jpg` — Handmade Simple Beaded Veil
- `v4-main.jpg`, `v4-hover.jpg` — Handmade Simple Plain Veil
- `v5-main.jpg`, `v5-hover.jpg` — Handmade Ribbon Veil 60 inches
- `v6-main.jpg`, `v6-hover.jpg` — Aurelia Cathedral Veil (Blush)
- `v7-main.jpg`, `v7-hover.jpg` — Maris Full Cathedral Veil

### Scarves

- `s1-main.jpg`, `s1-hover.jpg` — Korean Style Satin Long Scarf
  - Variants: `s1-black.jpg`, `s1-pink.jpg`, `s1-gray.jpg`, `s1-white.jpg`, `s1-green.jpg`, `s1-blue.jpg`, `s1-brown.jpg`, `s1-violet.jpg`, `s1-wine-red.jpg`, `s1-navy-blue.jpg`, `s1-khaki.jpg`, `s1-maroon.jpg`
- `s2-main.jpg`, `s2-hover.jpg` — Shades of Blue Handbag Scarf
  - Variants: `s2-blue-stripes.jpg`, `s2-g-frame.jpg`, `s2-mini-strawberries.jpg`, `s2-plaid-khaki.jpg`
- `s3-main.jpg`, `s3-hover.jpg` — Pinky Colour Handbag Scarf Tie
  - Variants: `s3-pink-diamonds.jpg`, `s3-chain-pink-plaid.jpg`, `s3-pixel-pink-grid.jpg`, `s3-floral-pink.jpg`
- `s4-main.jpg`, `s4-hover.jpg` — Black Polka Dots White Twilly Scarf

### Accessories

- `a1-main.jpg`, `a1-hover.jpg` — XL Satin Silk Hair Scrunchie
  - Variants: `a1-white.jpg`, `a1-light-taupe.jpg`, `a1-beige.jpg`, `a1-brown.jpg`
- `a2-main.jpg`, `a2-hover.jpg` — Retro Knitted Anti-Slip Headband
  - Variants: `a2-black.jpg`, `a2-brown.jpg`
- `a3-main.jpg`, `a3-hover.jpg` — Modern Filipiniana Mikado Detachable Sleeves
  - Variants: `a3-plain.jpg`, `a3-pearl.jpg`

### Dolls

- `d1-main.jpg`, `d1-hover.jpg` — Xianxian Supermodel Flexible Doll
  - Variants: `d1-black-curly-hair.jpg`, `d1-white-curly-hair.jpg`, `d1-black-braided-hair.jpg`, `d1-white-long-hair.jpg`, `d1-pink-big-curly-hair.jpg`, `d1-mini-hair.jpg`, `d1-black-long-hair.jpg`, `d1-white-pontytail-hair.jpg`, `d1-white-big-curly-hair.jpg`
- `d2-main.jpg`, `d2-hover.jpg` — Acrylic Metal Doll Display Stand

### Lifestyle

- `h1-main.jpg`, `h1-hover.jpg` — Activated Bamboo Charcoal Bag
  - Variants: `h1-100g.jpg`, `h1-500g.jpg`
- `h2-main.jpg`, `h2-hover.jpg` — Ultralight Inflatable Camping Sleeping Pad
  - Variants: `h2-grey.jpg`, `h2-black.jpg`
- `h3-main.jpg`, `h3-hover.jpg` — Six-Fold UPF50+ Capsule Mini UV Umbrella
  - Variants: `h3-yellow.jpg`, `h3-blue.jpg`, `h3-violet.jpg`, `h3-navy-blue.jpg`, `h3-black.jpg`, `h3-pink.jpg`, `h3-dark-green.jpg`, `h3-green.jpg`, `h3-light-gray.jpg`, `h3-orange.jpg`, `h3-maroon.jpg`, `h3-beige.jpg`
- `h4-main.jpg`, `h4-hover.jpg` — JUPESO Foldable Five-Fold Pocket Umbrella
  - Variants: `h4-black.jpg`, `h4-blue.jpg`, `h4-pink.jpg`
- `h5-main.jpg`, `h5-hover.jpg` — Digital Precision Kitchen Timer
- `h6-main.jpg`, `h6-hover.jpg` — Auto Vent Aromatic Car Diffuser Clip

## Tips

- The hover image should differ noticeably from the main (e.g. lifestyle shot vs. flat lay, or back vs. front).
- For variants with similar visuals, you can omit hover images — the card will gracefully fall back.
- If you change a filename, update the matching `image:` / `imageHover:` path in `lib/data/products.ts`.
