# brand_assets/

Drop your real Billy Francis Couture logo files here.

When you do, two places will use them:

1. **Favicon** — replace [`app/icon.svg`](../../app/icon.svg) with your logo
   (SVG preferred). Next.js auto-serves any `icon.{ico,png,svg}` in `app/` as
   the site favicon — no other config needed.

2. **In-page brand mark** — update [`components/brand-mark.tsx`](../../components/brand-mark.tsx)
   to render an `<Image src="/brand_assets/your-logo.svg" />` instead of the
   inline circular wordmark. Anything in `public/brand_assets/` is served at
   `/brand_assets/<filename>` at runtime.

Suggested filenames:
- `logo.svg`        — primary mark
- `logo-black.svg`  — for light backgrounds
- `logo-white.svg`  — for dark backgrounds (used in the footer)
- `wordmark.svg`    — text-only treatment
