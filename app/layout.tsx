import type { Metadata, Viewport } from "next";
import { Red_Hat_Display } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ScrollRefresh } from "@/components/motion";
import "./globals.css";

// Red Hat Display: the closest match to the thin, wide geometric letterforms of the ZEN wordmark.
const zen = Red_Hat_Display({
  variable: "--font-zen",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

// Absolute base for Open Graph URLs: the Vercel production domain when deployed, localhost in development.
const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : `http://localhost:${process.env.PORT ?? 3000}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zen Resort Bali — Ayurveda, Yoga & Wellness Retreats",
    template: "%s — Zen Resort Bali",
  },
  description:
    "Yoga and wellness retreats in untouched North Bali, where Balinese healing traditions meet ancient Ayurvedic wisdom.",
  openGraph: {
    title: "Zen Resort Bali — Ayurveda, Yoga & Wellness Retreats",
    description: "Ayurveda, yoga and Balinese healing in untouched North Bali.",
    images: ["/img/hero-pause.webp"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf8f1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={zen.variable}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ivory focus:p-3">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ScrollRefresh />
      </body>
    </html>
  );
}
