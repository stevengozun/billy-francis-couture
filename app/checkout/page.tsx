import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CheckoutForm } from "@/components/checkout/checkout-form";

export const metadata = {
  title: "Checkout — Billy Francis Couture",
};

export default function CheckoutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pt-[100px]">
        <CheckoutForm />
      </main>
      <SiteFooter />
    </>
  );
}
