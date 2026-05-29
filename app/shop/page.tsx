import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ShopGrid } from "@/components/product/shop-grid";
import type { CategoryOrAll } from "@/lib/types";

const VALID: CategoryOrAll[] = ["All", "Veils", "Scarves", "Accessories", "Dolls", "Lifestyle"];

export const metadata = {
  title: "Shop — Billy Francis Couture",
  description: "Browse handcrafted veils, scarves, accessories and more from our Manila atelier.",
};

export default function ShopPage({
  searchParams,
}: {
  searchParams?: { cat?: string };
}) {
  const raw = searchParams?.cat;
  const initial: CategoryOrAll = (VALID as string[]).includes(raw ?? "")
    ? (raw as CategoryOrAll)
    : "All";

  return (
    <>
      <SiteHeader />
      <main id="main" className="pt-[100px]">
        <ShopGrid initialCategory={initial} />
      </main>
      <SiteFooter />
    </>
  );
}
