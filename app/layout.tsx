import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { CursorProvider } from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Editorial grotesk for display type + a clean workhorse sans for body copy.
// In production, swap these for a licensed pairing (e.g. PP Neue Montreal /
// Suisse Int'l) — next/font makes that a one-line change.
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.twinkasinghal.com"),
  title: {
    default: "Twinka Singhal — SEO Specialist & Organic Growth Strategist",
    template: "%s | Twinka Singhal",
  },
  description:
    "Twinka Singhal is an SEO specialist with 10+ years of experience helping brands scale organic traffic, rankings, local visibility, and AI search citations through technical SEO, content strategy, and AEO/GEO.",
  openGraph: {
    type: "website",
    siteName: "Twinka Singhal",
    title: "Twinka Singhal — SEO Specialist & Organic Growth Strategist",
    description:
      "Technical SEO, content authority, local search dominance, and AI search visibility (AEO/GEO) across India, USA, UK, Canada & GCC.",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-paper text-ink">
        <CursorProvider>
          <SmoothScroll>
            <Header />
            <PageTransition>
              <main>{children}</main>
              <Footer />
            </PageTransition>
          </SmoothScroll>
        </CursorProvider>
      </body>
    </html>
  );
}
