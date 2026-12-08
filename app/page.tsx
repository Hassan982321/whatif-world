import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles, Zap } from "lucide-react";
import { Explore } from "@/components/explore";
import { allQuestions } from "@/lib/expanded-questions";

export default function HomePage() {
  const featured = allQuestions.find((q) => q.featured) ?? questions[0];
  return (
    <main>
      <section className="relative pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="hero-glow" />
        <div className="container relative text-center">
          <div className="eyebrow mx-auto"><span className="eyebrow-dot" /> A universe of possibilities</div>
          <h1 className="display mx-auto mt-7 max-w-[900px] text-5xl font-semibold leading-[1.08] tracking-[-.065em] sm:text-7xl lg:text-[82px]">One question can<br className="hidden sm:block" /> change <span className="gradient-text">everything.</span></h1>
          <p className="mx-auto mt-7 max-w-[590px] text-base leading-8 text-[#a0a6b9] sm:text-lg">What if the impossible wasn't so impossible? Explore fascinating scenarios, challenge what you know, and let your imagination run wild.</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3"><a href="#explore" className="primary-btn">Explore questions <ArrowRight size={16} /></a><Link href="/about/" className="secondary-btn">Discover our world <ArrowUpRight size={15} /></Link></div>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-[#81889d]"><span className="flex items-center gap-2"><Sparkles size={14} className="text-[#b9adff]" /> Curiosity-powered</span><span className="flex items-center gap-2"><Zap size={14} className="text-[#80dfe9]" /> Bite-sized discoveries</span><span className="flex items-center gap-2"><ArrowDown size={14} /> Endless possibilities</span></div>
        </div>
      </section>
      <section className="container pb-20">
        <Link href={`/${featured.slug}/`} className="feature-card group block p-7 sm:p-10">
          <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1.2fr_.8fr]">
            <div>
              <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#c6baff]"><Sparkles size={14} /> Featured thought experiment</div>
              <span className="pill mb-4">{featured.category} · {featured.readTime}</span>
              <h2 className="display max-w-[570px] text-3xl font-semibold leading-tight tracking-[-.045em] sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 max-w-[520px] text-sm leading-7 text-[#b0b4c7]">{featured.excerpt}</p>
              <span className="primary-btn mt-7">Explore this scenario <ArrowUpRight size={15} /></span>
            </div>
            <div className="relative mx-auto flex aspect-square w-full max-w-[300px] items-center justify-center">
              <div className="absolute inset-[10%] rounded-full border border-[#b8aaff]/20" />
              <div className="absolute inset-[20%] rounded-full border border-dashed border-[#83dce7]/25" />
              <div className="absolute inset-[30%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#c9bdff,#6b55ba_48%,#1c2340_78%)] shadow-[0_0_85px_rgba(142,121,255,.35)]" />
              <div className="absolute right-[15%] top-[25%] h-4 w-4 rounded-full bg-[#80e2ed] shadow-[0_0_25px_#80e2ed]" />
              <div className="absolute bottom-[18%] left-[17%] h-2.5 w-2.5 rounded-full bg-[#b9aaff] shadow-[0_0_20px_#b9aaff]" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center"><div className="display text-4xl font-bold">?</div><div className="mt-1 text-[10px] uppercase tracking-[.2em] text-white/70">Imagine more</div></div>
            </div>
          </div>
        </Link>
      </section>
      <div className="container"><Explore /></div>
      <section className="container mt-20">
        <div className="rounded-2xl border border-white/[.08] bg-[linear-gradient(110deg,rgba(155,135,255,.10),rgba(112,225,239,.06))] px-7 py-9 text-center sm:px-12">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#b9adff]">Stay curious</p>
          <h2 className="display mt-3 text-2xl font-semibold tracking-[-.04em] sm:text-3xl">The world is full of what ifs.</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#9ba1b5]">Every great discovery begins with a question. Keep asking, keep exploring, and never stop wondering.</p>
          <a href="#explore" className="secondary-btn mt-6">Find your next question <ArrowRight size={14} /></a>
        </div>
      </section>
    </main>
  );
}
