import type { BadgeKey } from "@/lib/types";

const LABELS: Record<BadgeKey, { className: string; text: string }> = {
  handmade: { className: "badge", text: "✦ Handmade" },
  free: { className: "badge --ship", text: "Free Shipping" },
  best: { className: "badge --gold", text: "Bestseller" },
  premium: { className: "badge --ink", text: "Premium" },
  fire: { className: "badge --fire", text: "🔥 50 sold" },
  heritage: { className: "badge --heritage", text: "🇵🇭 Local Heritage" },
  rating: { className: "badge --rating", text: "★ 5.0" },
};

export function ProductBadges({ keys }: { keys?: BadgeKey[] }) {
  if (!keys || keys.length === 0) return null;
  return (
    <>
      {keys.map((k) => (
        <span key={k} className={LABELS[k].className}>{LABELS[k].text}</span>
      ))}
    </>
  );
}
