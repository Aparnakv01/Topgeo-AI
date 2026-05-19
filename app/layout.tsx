import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import CookieBanner from "@/components/CookieBanner";

export const metadata: Metadata = {
  metadataBase: new URL("https://topgeo.ai"),
  title: {
    default: "TopGEO.ai — Rank Higher in AI Search. Get Found in ChatGPT, Gemini & More.",
    template: "%s · TopGEO.ai"
  },
  description:
    "TopGEO is the Generative Engine Optimization platform that helps brands track, measure, and optimize visibility across ChatGPT, Google AI Overviews, Perplexity, Claude, Gemini, and other AI answer engines.",
  keywords: [
    "Generative Engine Optimization",
    "GEO",
    "AI SEO",
    "ChatGPT visibility",
    "AI search ranking",
    "LLM optimization",
    "AI brand monitoring",
    "Perplexity SEO",
    "Google AI Overviews"
  ],
  authors: [{ name: "TopGEO.ai" }],
  creator: "TopGEO.ai",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://topgeo.ai",
    siteName: "TopGEO.ai",
    title: "TopGEO.ai — Generative Engine Optimization platform",
    description:
      "Track, measure, and optimize visibility across AI-powered search engines and answer platforms."
  },
  twitter: {
    card: "summary_large_image",
    title: "TopGEO.ai — Rank in AI Search",
    description:
      "The Generative Engine Optimization platform for ChatGPT, Gemini, Perplexity, Claude and more."
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" }
};

export const viewport: Viewport = {
  themeColor: "#0B1020",
  width: "device-width",
  initialScale: 1
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "TopGEO.ai",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: "https://topgeo.ai",
  description:
    "Generative Engine Optimization platform that tracks brand visibility across AI search engines and assistants.",
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "USD",
    lowPrice: "49",
    highPrice: "499"
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "248"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="relative min-h-screen bg-brand-bg text-brand-ink antialiased">
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-32 left-1/2 h-[640px] w-[1100px] -translate-x-1/2 bg-grad-soft blur-3xl" />
          <div className="absolute -bottom-32 left-0 h-[420px] w-[420px] rounded-full bg-brand-primary/10 blur-3xl" />
          <div className="absolute -bottom-32 right-0 h-[420px] w-[420px] rounded-full bg-brand-secondary/10 blur-3xl" />
        </div>
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
        <BackToTop />
        <CookieBanner />
      </body>
    </html>
  );
}
