import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { body, heading, hindi } from "@/lib/fonts";
import { business } from "@/data/business";
import { ogImage } from "@/data/images";
import { localBusinessJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { Providers } from "@/components/layout/Providers";
import { TopStrip } from "@/components/layout/TopStrip";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { QuickView } from "@/components/product/QuickView";
import { Toast } from "@/components/layout/Toast";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: `Saree & Suit Shop in Nangloi, Delhi | ${business.name}`,
    template: `%s | ${business.name}`,
  },
  description: `${business.name} – silk, cotton, designer & bridal sarees and Punjabi/salwar suits in Punjabi Basti, Nangloi, Delhi. Fair prices, easy exchange, order on WhatsApp.`,
  keywords: ["saree shop Nangloi", "ladies suit shop Nangloi", "saree shop West Delhi", "Punjabi suit Nangloi", "bridal saree Delhi", "Kanha Fashion"],
  openGraph: { siteName: business.name, locale: "en_IN", type: "website", images: [ogImage] },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#6B1D2A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${heading.variable} ${body.variable} ${hindi.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-maroon">
          Skip to content
        </a>
        <JsonLd data={localBusinessJsonLd()} />
        <Providers>
          <TopStrip />
          <Header />
          <main id="main" className="min-h-[60vh] pb-4">{children}</main>
          <Footer />
          <MobileNav />
          <FloatingActions />
          <SearchOverlay />
          <QuickView />
          <Toast />
        </Providers>
      </body>
    </html>
  );
}
