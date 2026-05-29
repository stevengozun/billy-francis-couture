import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CartView } from "@/components/cart/cart-view";

export const metadata = {
  title: "Your cart — Billy Francis Couture",
};

export default function CartPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pt-[100px]">
        <CartView />
      </main>
      <SiteFooter />
    </>
  );
}
