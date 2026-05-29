import sharp from "sharp";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = resolve(__dirname, "..", "public", "og.png");

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g1" cx="85%" cy="10%" r="60%">
      <stop offset="0%" stop-color="#F5E6E8" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#F5E6E8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="10%" cy="95%" r="55%">
      <stop offset="0%" stop-color="#C9A87C" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#C9A87C" stop-opacity="0"/>
    </radialGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="14"/>
      <feOffset dx="0" dy="14" result="o"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.10"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <rect width="1200" height="630" fill="#FAF8F5"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <rect width="1200" height="630" fill="url(#g2)"/>

  <line x1="80"  y1="60"  x2="1120" y2="60"  stroke="#C9A87C" stroke-opacity="0.35" stroke-width="1"/>
  <line x1="80"  y1="570" x2="1120" y2="570" stroke="#C9A87C" stroke-opacity="0.35" stroke-width="1"/>

  <g transform="translate(600, 215)" filter="url(#shadow)">
    <circle cx="0" cy="0" r="100" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
    <text x="0" y="-18" text-anchor="middle"
          font-family="Helvetica, Arial, sans-serif" font-weight="900"
          font-size="18" fill="#1A1A1A" letter-spacing="1.5">BILLY</text>
    <text x="0" y="6" text-anchor="middle"
          font-family="Helvetica, Arial, sans-serif" font-weight="900"
          font-size="18" fill="#1A1A1A" letter-spacing="1.5">FRANCIS</text>
    <text x="0" y="30" text-anchor="middle"
          font-family="Helvetica, Arial, sans-serif" font-weight="900"
          font-size="18" fill="#1A1A1A" letter-spacing="1.5">COUTURE</text>
  </g>

  <text x="600" y="430" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif"
        font-style="italic" font-weight="500"
        font-size="78" fill="#1A1A1A" letter-spacing="-1.5">
    Handcrafted with heart.
  </text>

  <text x="600" y="500" text-anchor="middle"
        font-family="Helvetica, Arial, sans-serif"
        font-size="20" fill="#8A8A8A" letter-spacing="7">
    BILLY FRANCIS COUTURE · MANILA
  </text>

  <text x="600" y="545" text-anchor="middle"
        font-family="Helvetica, Arial, sans-serif"
        font-size="14" fill="#A6855A" letter-spacing="5">
    VEILS  ·  SCARVES  ·  ACCESSORIES
  </text>
</svg>`.trim();

mkdirSync(dirname(out), { recursive: true });
const png = await sharp(Buffer.from(svg)).png().toBuffer();
writeFileSync(out, png);
console.log(`Wrote ${out} (${png.length} bytes)`);
