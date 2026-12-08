import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles, Zap, Orbit, BookOpen, Telescope, BrainCircuit } from "lucide-react";
import { Explore } from "@/components/explore";
import { allQuestions } from "@/lib/expanded-questions";
import { AdsterraBanner468, AdsterraNativeBanner, AdsterraSideBanner, AdsterraSmartlink } from "@/components/adsterra-ads";

export const metadata: Metadata = {
  title: "What If Questions: Science, Space, Technology & the Future",
  description: "Browse more than 2,000 what-if questions and thought experiments. Explore science, space, technology, humanity, history, and future scenarios with clear, approachable explanations.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "What If Questions: Explore WhatIf World",
    description: "Discover thought-provoking what-if questions about science, space, technology, humanity, history, and the future.",
    type: "website",
    url: "/"
  },
  twitter: {
    card: "summary_large_image",
    title: "What If Questions | WhatIf World",
    description: "Explore more than 2,000 thought experiments and what-if questions."
  }
};

export default function HomePage() {
  const featured = allQuestions.find((q) => q.featured) ?? allQuestions[0];
  return (
    <main>
      <section className="relative overflow-hidden pb-16 pt-20 sm:pb-24 sm:pt-28">
        <div className="hero-glow" />
        <div className="container relative text-center">
          <div className="eyebrow mx-auto"><span className="eyebrow-dot" /> Your curiosity starts here</div>
          <h1 className="display mx-auto mt-7 max-w-[980px] text-5xl font-semibold leading-[1.04] tracking-[-.07em] sm:text-7xl lg:text-[88px]">Ask bigger.<br className="hidden sm:block" /> <span className="gradient-text">Imagine beyond.</span></h1>
          <p className="mx-auto mt-7 max-w-[650px] text-base leading-8 text-[#a0a6b9] sm:text-lg">What if the world worked differently? Explore more than 2,000 thought-provoking questions, discover science-backed ideas, and follow your curiosity into the unknown.</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href="#explore" className="primary-btn">Explore 2,000+ questions <ArrowRight size={16} /></a>
            <Link href={`/${featured.slug}/`} className="secondary-btn">Read featured question <ArrowUpRight size={15} /></Link>
          </div>
          <div className="mx-auto mt-14 grid max-w-[720px] grid-cols-3 gap-3">
            <div className="rounded-2xl border border-white/[.08] bg-white/[.025] px-3 py-5"><BookOpen className="mx-auto mb-2 text-[#b9adff]" size={19}/><strong className="display block text-2xl sm:text-3xl">{allQuestions.length}+</strong><span className="mt-1 block text-[10px] uppercase tracking-[.13em] text-[#858ba0] sm:text-xs">Questions</span></div>
            <div className="rounded-2xl border border-white/[.08] bg-white/[.025] px-3 py-5"><Telescope className="mx-auto mb-2 text-[#80dfe9]" size={19}/><strong className="display block text-2xl sm:text-3xl">6</strong><span className="mt-1 block text-[10px] uppercase tracking-[.13em] text-[#858ba0] sm:text-xs">Categories</span></div>
            <div className="rounded-2xl border border-white/[.08] bg-white/[.025] px-3 py-5"><BrainCircuit className="mx-auto mb-2 text-[#b9aaff]" size={19}/><strong className="display block text-2xl sm:text-3xl">∞</strong><span className="mt-1 block text-[10px] uppercase tracking-[.13em] text-[#858ba0] sm:text-xs">Possibilities</span></div>
          </div>
          <div className="mt-9 flex items-center justify-center gap-2 text-xs text-[#81889d]"><Sparkles size={14} className="text-[#b9adff]" /> Curiosity-powered discoveries <span className="mx-1">·</span><Zap size={14} className="text-[#80dfe9]" /> New perspectives</div>
        </div>
      </section>
      <AdsterraBanner468 />
      <AdsterraSideBanner />
      <section className="container pb-16 sm:pb-20">
        <Link href={`/${featured.slug}/`} className="feature-card group block p-7 sm:p-10">
          <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1.2fr_.8fr]">
            <div>
              <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#c6baff]"><Sparkles size={14} /> Editor's pick · Featured thought experiment</div>
              <span className="pill mb-4">{featured.category} · {featured.readTime}</span>
              <h2 className="display max-w-[570px] text-3xl font-semibold leading-tight tracking-[-.045em] sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 max-w-[520px] text-sm leading-7 text-[#b0b4c7]">{featured.excerpt}</p>
              <span className="primary-btn mt-7">Explore this question <ArrowUpRight size={15} /></span>
            </div>
            <div className="relative mx-auto flex aspect-square w-full max-w-[300px] items-center justify-center">
              <div className="absolute inset-[7%] rounded-full border border-[#b8aaff]/20" />
              <div className="absolute inset-[18%] rounded-full border border-dashed border-[#83dce7]/25" />
              <div className="absolute inset-[29%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#c9bdff,#6b55ba_48%,#1c2340_78%)] shadow-[0_0_85px_rgba(142,121,255,.35)]" />
              <div className="absolute right-[15%] top-[25%] h-4 w-4 rounded-full bg-[#80e2ed] shadow-[0_0_25px_#80e2ed]" />
              <div className="absolute bottom-[18%] left-[17%] h-2.5 w-2.5 rounded-full bg-[#b9aaff] shadow-[0_0_20px_#b9aaff]" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center"><Orbit className="mx-auto mb-1 text-white/80" size={25}/><div className="display text-4xl font-bold">?</div><div className="mt-1 text-[10px] uppercase tracking-[.2em] text-white/70">Imagine more</div></div>
            </div>
          </div>
        </Link>
      </section>
      <AdsterraNativeBanner />
      <div className="container"><Explore /></div>
      <div className="container"><AdsterraSmartlink /></div>
      <section className="container mb-20 mt-20">
        <div className="rounded-3xl border border-white/[.08] bg-[linear-gradient(110deg,rgba(155,135,255,.11),rgba(112,225,239,.06))] px-7 py-10 text-center sm:px-12 sm:py-14">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#b9adff]">Keep your curiosity alive</p>
          <h2 className="display mt-3 text-2xl font-semibold tracking-[-.04em] sm:text-3xl">Every answer starts with a question.</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#9ba1b5]">Explore a new idea today. Share a question with a friend. Look at the familiar world from a different angle.</p>
          <a href="#explore" className="secondary-btn mt-6">Find your next question <ArrowDown size={14} /></a>
        </div>
      </section>
    </main>
  );
}
