import Link from "next/link";
import { Orbit, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="nav-blur sticky top-0 z-50">
      <div className="container flex h-[72px] items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="brand-mark"><Orbit size={19} strokeWidth={2.5} /></span>
          <span className="display text-[18px] font-bold tracking-[-.04em]">WhatIf<span className="text-[#a99aff]">World</span></span>
        </Link>
        <nav className="hidden items-center gap-8 text-[13px] font-medium text-[#a9aec0] sm:flex">
          <Link className="transition hover:text-white" href="/">Explore</Link>
          <a className="transition hover:text-white" href="/#categories">Categories</a>
          <Link className="transition hover:text-white" href="/about/">About</Link><a className="transition hover:text-white" href="#site-footer">Footer</a>
        </nav>
        <div className="flex items-center gap-2"><ThemeToggle /><Link href="/#explore" className="secondary-btn !px-3 !py-2 text-[12px]">Start exploring <ArrowUpRight size={14} /></Link></div>
      </div>
    </header>
  );
}
