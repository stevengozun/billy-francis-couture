import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ProductDetail } from "@/components/product/product-detail";
import { PRODUCTS, getProduct } from "@/lib/data/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const p = getProduct(params.id);
  if (!p) return { title: "Not found — Billy Francis Couture" };
  return {
    title: `${p.name} — Billy Francis Couture`,
    description: `${p.name}. Handcrafted in Manila. ₱${p.price.toLocaleString()}.`,
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProduct(params.id);
  if (!product) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main" className="pt-[100px]">
        <ProductDetail product={product} />
      </main>
      <SiteFooter />
    </>
  );
}
