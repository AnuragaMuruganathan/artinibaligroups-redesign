import type { Metadata, Viewport } from "next";
import { Open_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FooterHeight from "@/components/FooterHeight";
import SmoothScroll from "@/components/SmoothScroll";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";
import "./sections.css";

// One family site-wide: Open Sans, the menu font (also the "Hotels, Resort, Restaurant & Spa" line in the logo).
const openSans = Open_Sans({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-open-sans", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Artini Bali Groups | Boutique Balinese stays in Ubud",
    template: "%s | Artini Bali Groups",
  },
  description:
    "Family-owned boutique stays in the heart of Ubud, Bali: Artini 2 Cottages, Artini Bisma Ubud and Artropeace Ubud Retreat & Villas.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    siteName: "Artini Bali Groups",
    locale: "en_US",
    images: [{ url: "/img/hero-1-1600.webp", width: 1600, height: 1066, alt: "Pool and gardens at Artini Bali Groups, Ubud" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#141414",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={openSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--gold)] focus:px-5 focus:py-3 focus:text-[var(--ink)]">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FooterHeight />
        <SmoothScroll />
      </body>
    </html>
  );
}
