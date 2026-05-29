import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/common/marquee";
import { TrustBar } from "@/components/common/trust-bar";
import { CategoriesBento } from "@/components/home/categories-bento";
import { Bestsellers } from "@/components/home/bestsellers";
import { VeilSpotlight } from "@/components/home/veil-spotlight";
import { AllProducts } from "@/components/home/all-products";
import { About } from "@/components/home/about";
import { ShippingPolicies } from "@/components/home/shipping-policies";

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Marquee />
        <TrustBar />
        <CategoriesBento />
        <Bestsellers />
        <VeilSpotlight />
        <AllProducts />
        <About />
        <ShippingPolicies />
      </main>
      <SiteFooter />
    </>
  );
}
