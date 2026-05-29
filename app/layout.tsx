import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, DM_Sans } from "next/font/google";
import "./globals.css";
import { IntroAnimation } from "@/components/layout/intro-animation";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const ui = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-ui",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Billy Francis Couture — Handcrafted Veils, Scarves & Accessories",
  description:
    "A small Philippine workshop making handcrafted veils, silk scarves and considered accessories. Free shipping on orders ₱500+. Cash on Delivery available.",
  metadataBase: new URL("https://billy-francis-couture.steven-gozun.workers.dev"),
  openGraph: {
    title: "Billy Francis Couture — Handcrafted with Heart",
    description:
      "A small Philippine workshop making handcrafted veils, silk scarves and considered accessories.",
    type: "website",
    siteName: "Billy Francis Couture",
    locale: "en_PH",
    url: "https://billy-francis-couture.steven-gozun.workers.dev",
    images: [
      {
        url: "https://billy-francis-couture.steven-gozun.workers.dev/og.png",
        secureUrl: "https://billy-francis-couture.steven-gozun.workers.dev/og.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Billy Francis Couture — Handcrafted with Heart",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Billy Francis Couture — Handcrafted with Heart",
    description:
      "Handcrafted veils, silk scarves and considered accessories — sewn in Manila.",
    images: ["https://billy-francis-couture.steven-gozun.workers.dev/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${ui.variable} ${body.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('bfc.introSeen')==='1')document.documentElement.classList.add('intro-seen')}catch(e){}",
          }}
        />
        <style
          dangerouslySetInnerHTML={{
            __html:
              "html:not(.intro-seen) body{overflow:hidden}" +
              "html.intro-seen .intro{display:none!important}" +
              ".intro{position:fixed;inset:0;z-index:9999;background:#FAF8F5;display:grid;place-items:center}",
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <IntroAnimation />
        {children}
      </body>
    </html>
  );
}
