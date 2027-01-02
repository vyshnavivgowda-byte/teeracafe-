import type { Metadata, Viewport } from "next";
import { Noto_Serif_Kannada, Playfair_Display, Poppins, Roboto } from "next/font/google";
import type { ReactNode } from "react";
import { Footer, MobileBar } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const head = Playfair_Display({ subsets: ["latin"], style: ["normal"], variable: "--f-head" });
const navFont = Poppins({ weight: ["400", "500"], style: ["normal", "italic"], subsets: ["latin"], variable: "--f-nav" });
const text = Roboto({ subsets: ["latin"], variable: "--f-text" });
const kannada = Noto_Serif_Kannada({ subsets: ["kannada"], variable: "--f-kn", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Teera Resto Cafe | Lakeside Heaven", template: "%s | Teera Resto Cafe" },
  description: "A lakeside cafe to slow down, share good food and watch the water. See the menu and reserve a table.",
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", images: [{ url: "/media/feast.jpg", width: 2000, height: 1060 }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#242424", viewportFit: "cover" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: site.name,
  slogan: site.tagline,
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  image: `${siteUrl}/media/feast.jpg`,
  menu: `${siteUrl}/menu`,
  ...(site.address && { address: site.address }),
  ...(site.phone && { telephone: `+${site.phone}` }),
  ...(site.email && { email: site.email }),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${head.variable} ${text.variable} ${navFont.variable} ${kannada.variable}`}>
      <body>
        {/* A refresh starts at the banner again; the back button still returns to where the visitor was. */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(performance.getEntriesByType("navigation")[0].type==="reload"){history.scrollRestoration="manual";if(location.hash)history.replaceState(history.state,"",location.pathname+location.search);var u=0,t=function(){u||scrollTo({top:0,behavior:"instant"})};["wheel","touchstart","keydown","pointerdown"].forEach(function(n){addEventListener(n,function(){u=1},{once:true,passive:true})});addEventListener("DOMContentLoaded",t);addEventListener("load",function(){t();setTimeout(function(){t();history.scrollRestoration="auto"},300)})}}catch(e){}` }} />
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
