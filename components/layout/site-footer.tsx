import Link from "next/link";
import { BrandMark } from "@/components/common/brand-mark";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--ink)] text-[#B8B2A6] pt-20 pb-8 relative">
      <div className="container-page">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12 pb-14 border-b border-white/10">
          <div>
            <Link href="/" className="brand flex items-center gap-[14px]">
              <span className="brand-mark" style={{ background: "#fff", borderColor: "#fff" }}>
                <BrandMark />
              </span>
              <span className="brand-wordmark" style={{ color: "#fff" }}>
                Billy Francis<br />Couture
              </span>
            </Link>
            <p className="mt-4 font-display italic text-[20px] leading-snug text-[#E2DCCF] max-w-[320px]">
              Handcrafted with heart. Worn with elegance.
            </p>
            <div className="mt-5 inline-flex flex-col gap-2 bg-white/[0.04] border border-white/10 rounded-[12px] p-[18px]">
              <strong className="block font-ui text-[11px] tracking-[0.22em] uppercase text-white">We accept</strong>
              <span className="font-body text-[13px] text-[#E2DCCF]">
                Debit/Credit · GCash · Maya · Bank Account
              </span>
            </div>
          </div>

          <FooterColumn title="Shop" links={[
            ["/shop?cat=Veils", "Veils"], ["/shop?cat=Scarves", "Scarves"],
            ["/shop?cat=Accessories", "Accessories"], ["/shop?cat=Dolls", "Dolls"], ["/shop?cat=Lifestyle", "Lifestyle"],
          ]} />

          <FooterColumn title="House" links={[
            ["/#about", "Our Story"], ["/#shipping", "Shipping"], ["/#shipping", "Returns"],
          ]} />

          <FooterColumn title="Contact" links={[
            ["mailto:hello@billyfranciscouture.ph", "hello@billyfranciscouture.ph"],
          ]} />
        </div>

        <div className="pt-7 flex flex-wrap justify-between gap-5 font-ui text-[11.5px] tracking-[0.06em] text-[#8C8678]">
          <div>© {new Date().getFullYear()} Billy Francis Couture. All rights reserved.</div>
          <div>Prices in Philippine Peso · Free shipping ₱500+ · COD available</div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div>
      <h4 className="text-white font-ui text-[11px] tracking-[0.22em] uppercase font-medium mb-[18px]">{title}</h4>
      <ul className="list-none p-0 m-0 grid gap-[10px]">
        {links.map(([href, label]) => {
          const isExternal = href.startsWith("http") || href.startsWith("mailto:");
          const className = "font-body text-[14px] text-[#B8B2A6] hover:text-[var(--gold)] transition-colors";
          return (
            <li key={label}>
              {isExternal ? (
                <a
                  href={href}
                  className={className}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                >
                  {label}
                </a>
              ) : (
                <Link href={href} className={className}>
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
