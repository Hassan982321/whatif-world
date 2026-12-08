import Link from "next/link";
import { Orbit, Heart } from "lucide-react";

export function SiteFooter() {
  return (
    <footer id="site-footer" className="section-line mt-24 scroll-mt-24">
      <div className="container grid gap-10 py-12 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" className="mb-3 flex items-center gap-3">
            <span className="brand-mark"><Orbit size={18} /></span>
            <span className="display text-lg font-bold">WhatIf<span className="text-[#a99aff]">World</span></span>
          </Link>
          <p className="max-w-sm text-sm leading-7 text-[#9298ad]">A home for curious minds. Explore the questions that make you see the world differently.</p>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-white">Explore</p>
          <div className="flex flex-col gap-3 text-sm"><Link className="footer-link" href="/#explore">All questions</Link><Link className="footer-link" href="/#categories">Categories</Link><Link className="footer-link" href="/about/">About us</Link></div>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-white">The idea</p>
          <p className="text-sm leading-7 text-[#9298ad]">Ask better questions. Discover unexpected answers. Stay curious.</p>
        </div>
      </div>
      <div className="section-line">
        <div className="container flex flex-col justify-between gap-3 py-5 text-xs text-[#777f96] sm:flex-row">
          <span>© {new Date().getFullYear()} WhatIf World. Made for curious minds.</span>
          <span className="inline-flex items-center gap-1">Built with curiosity <Heart size={12} className="text-[#a99aff]" /></span>
        </div>
      </div>
    </footer>
  );
}
