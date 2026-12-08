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
  description: "Explore fascinating what-if questions about science, space, humanity, history, and the future. Think beyond the ordinary.",
  keywords: ["what if", "thought experiments", "science questions", "space facts", "future scenarios", "curiosity"],
  icons: { icon: "/favicon.svg" },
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
