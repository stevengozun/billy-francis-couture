import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata = {
  title: "Thank you — Billy Francis Couture",
};

export default function SuccessPage({
  searchParams,
}: {
  searchParams?: { order?: string };
}) {
  const order = searchParams?.order;
  return (
    <>
      <SiteHeader />
      <main id="main" className="pt-[140px]">
        <section className="py-[clamp(40px,6vw,80px)]">
          <div className="container-page text-center max-w-[640px] mx-auto">
            <div className="sec-eyebrow justify-center">
              <span className="num">Order confirmed</span>
              <hr />
            </div>
            <h1 className="sec-title">Thank you.</h1>
            <p className="mt-6 text-[15px] text-[var(--body)] leading-[1.7]">
              We received your order{order ? <> — <strong className="font-ui">#{order}</strong></> : ""}. A
              confirmation has been sent to your email. We&apos;ll begin handcrafting your pieces
              shortly and ship within 1–2 days.
            </p>
            <div className="mt-8 flex gap-3 justify-center flex-wrap">
              <Link href="/shop" className="btn btn-primary">Continue shopping</Link>
              <Link href="/" className="btn btn-outline">Back home</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
