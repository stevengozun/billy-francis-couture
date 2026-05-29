export type Category =
  | "Veils"
  | "Scarves"
  | "Accessories"
  | "Dolls"
  | "Lifestyle";

export type CategoryOrAll = "All" | Category;

export type BadgeKey =
  | "handmade"
  | "free"
  | "best"
  | "premium"
  | "fire"
  | "heritage"
  | "rating";

export type DecoKey = "veil" | "stripes" | "polka" | "grain";

export type BgKey =
  | "bg-blush"
  | "bg-cream"
  | "bg-rose"
  | "bg-noir"
  | "bg-sage"
  | "bg-blue"
  | "bg-violet"
  | "bg-honey"
  | "bg-mint"
  | "bg-white";

export type Variant = {
  /** Display name, e.g. "Black", "Blue", "Pink" */
  name: string;
  /** Hex used in the image gradient + indicator. */
  color: string;
  /** Optional override image URL — when null, the gradient placeholder is used. */
  image?: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  priceSuffix?: string;
  cat: Category;
  bg: BgKey;
  deco?: DecoKey;
  badges?: BadgeKey[];
  sold: number;
  initial: string;
  /** Primary product image, e.g. "/products/s1-main.jpg". When omitted the gradient + initial placeholder is used. */
  image?: string;
  /** Secondary image shown on hover on the product card. Falls back to `image` when omitted. */
  imageHover?: string;
  /** When present, renders the image-card variant picker (like the umbrella screenshot). */
  variants?: Variant[];
};
