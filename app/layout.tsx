import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://whatif-world.pages.dev"),
  title: {
    default: "WhatIf World — Explore the Power of What If",
    template: "%s | WhatIf World"
  },
  description: "Explore 2,000+ what-if questions and thought experiments about science, space, technology, humanity, history, and the future. Discover clear explanations and imagine new possibilities.",
  keywords: ["what if questions", "what if", "2,000 what if questions", "thought experiments", "science questions", "space questions", "technology questions", "future scenarios", "history questions", "curiosity"],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  icons: { icon: "/favicon.svg" },
  twitter: { card: "summary_large_image", title: "WhatIf World — 2,000+ What If Questions", description: "Explore 2,000+ fascinating what-if questions across science, space, humanity, history, and the future." },
  openGraph: {
    title: "WhatIf World — Explore the Power of What If",
    description: "Curiosity starts with one question. Explore extraordinary possibilities.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
