import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AdsterraPopunder, AdsterraSocialBar, AdsterraBanner468, AdsterraSideBanner, AdsterraSmartlink } from "@/components/adsterra-ads";

const siteUrl = "https://whatif-world.pages.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "WhatIf World – 2,000+ What If Questions & Thought Experiments",
    template: "%s | WhatIf World"
  },
  description: "Explore 2,000+ what-if questions and thought experiments about science, space, technology, humanity, history, and the future. Discover clear explanations, real-world context, and new perspectives.",
  applicationName: "WhatIf World",
  category: "Education",
  keywords: [
    "what if questions",
    "interesting what if questions",
    "science thought experiments",
    "space questions",
    "technology questions",
    "future scenarios",
    "history thought experiments",
    "humanity questions",
    "curiosity and learning"
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  icons: { icon: "/favicon.svg" },
  twitter: {
    card: "summary_large_image",
    title: "WhatIf World – Explore 2,000+ What If Questions",
    description: "Explore fascinating thought experiments across science, space, humanity, history, technology, and the future."
  },
  openGraph: {
    title: "WhatIf World – 2,000+ What If Questions & Thought Experiments",
    description: "Curiosity starts with one question. Explore science-backed ideas, thought experiments, and extraordinary possibilities.",
    type: "website",
    url: siteUrl,
    siteName: "WhatIf World",
    locale: "en_US"
  }
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "WhatIf World",
  url: siteUrl,
  description: "A collection of thought experiments and what-if questions about science, space, technology, humanity, history, and the future.",
  inLanguage: "en"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AdsterraPopunder />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <div className="site-shell">
          <SiteHeader />
          <AdsterraBanner468 />
          {children}
          <AdsterraSideBanner />
          <AdsterraSmartlink />
          <SiteFooter />
          <AdsterraSocialBar />
        </div>
      </body>
    </html>
  );
}
