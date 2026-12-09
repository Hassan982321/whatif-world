"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, Sparkles, Atom, Telescope, Users, Cpu, BookOpen, Clock3, X } from "lucide-react";
import { categories } from "@/lib/questions";
import { allQuestions } from "@/lib/expanded-questions";
import { AdsterraSmartlink, AdsterraBanner468 } from "@/components/adsterra-ads";

const icons: Record<string, typeof Atom> = { Science: Atom, Space: Telescope, Humanity: Users, Future: Cpu, History: BookOpen, Technology: Cpu };

export function Explore() {
  const [active, setActive] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(24);
  const filtered = useMemo(() => allQuestions.filter((q) => {
    const matchesCategory = active === "All" || q.category === active;
    const term = search.trim().toLowerCase();
    const matchesSearch = !term || q.title.toLowerCase().includes(term) || q.excerpt.toLowerCase().includes(term) || q.category.toLowerCase().includes(term) || q.intro.toLowerCase().includes(term) || q.sections.some((section) => section.heading.toLowerCase().includes(term) || section.body.toLowerCase().includes(term));
    return matchesCategory && matchesSearch;
  }), [active, search]);

  return (
    <section id="explore" className="scroll-mt-28">
      <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.17em] text-[#a99aff]"><Sparkles size={14} /> The curiosity collection</div>
          <h2 className="display text-3xl font-semibold tracking-[-.045em] sm:text-4xl">Explore the <span className="gradient-text">possibilities.</span></h2>
          <p className="mt-3 text-sm text-[#9298ad]">Browse 2,000+ thought experiments across science, space, humanity, history, and tomorrow.</p>
        </div>
        <div className="relative w-full md:max-w-[310px]">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7d849b]" />
          <input className="input-dark" value={search} onChange={(e) => { setSearch(e.target.value); setVisibleCount(24); }} placeholder="Search 2,000+ what-if questions..." aria-label="Search questions" />
          {search && <button onClick={() => { setSearch(""); setVisibleCount(24); }} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9298ad]"><X size={15} /></button>}
          <AdsterraSmartlink compact />
        </div>
      </div>

      <div className="mb-8 rounded-2xl border border-white/10 bg-white/[.025] p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#b9adff]">Popular questions</p><h3 className="display mt-1 text-xl font-semibold tracking-[-.03em]">Start with a big what-if</h3></div>
          <span className="text-[11px] text-[#858ba0]">Popular picks · editorial selection</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {["what-if-earth-stopped-spinning","what-if-the-moon-disappeared","what-if-humans-lived-200-years","what-if-we-travelled-at-light-speed","what-if-dinosaurs-never-went-extinct","what-if-ai-managed-our-cities"].map((slug) => {
            const question = allQuestions.find((item) => item.slug === slug);
            return question ? <Link key={slug} href={`/${slug}/`} className="rounded-full border border-white/10 bg-white/[.035] px-3 py-2 text-xs text-[#b8bdce] transition hover:border-[#a99aff]/50 hover:text-[#c8bdff]">{question.title}</Link> : null;
          })}
        </div>
      </div>\n      <div id="categories" className="mb-7 flex scroll-mt-28 flex-wrap gap-2">
        {categories.map((category) => <button key={category} onClick={() => { setActive(category); setVisibleCount(24); }} className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${active === category ? "border-[#a99aff]/50 bg-[#a99aff]/15 text-[#d2caff]" : "border-white/10 bg-white/[.025] text-[#9ba1b5] hover:border-white/20 hover:text-white"}`}>{category}</button>)}
      </div>
      <div className="mb-4 flex items-center justify-between text-xs text-[#858ba0]"><span>Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} matching · {allQuestions.length} total</span><span>Every card opens a full question page</span></div>
      {filtered.length ? <><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[...Array(Math.ceil(Math.min(visibleCount, filtered.length) / 6))].map((_, groupIndex) => (
          <div key={groupIndex} className="contents">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.slice(groupIndex * 6, groupIndex * 6 + 6).map((q) => {
                const Icon = icons[q.category] || Atom;
                return <Link href={`/${q.slug}/`} key={q.slug} className="question-card group">
                  <div className="mb-5 flex items-center justify-between"><span className="card-icon"><Icon size={19} /></span><span className="pill">{q.category}</span></div>
                  <h3 className="display mb-3 text-[19px] font-semibold leading-snug tracking-[-.035em] text-[#f0f0f8] transition group-hover:text-[#c8bdff]">{q.title}</h3>
                  <p className="mb-6 text-[13px] leading-6 text-[#9298ad]">{q.excerpt}</p>
                  <div className="mt-auto flex items-center justify-between border-t border-white/[.07] pt-4 text-[11px] text-[#777f96]"><span className="flex items-center gap-1.5"><Clock3 size={13} /> {q.readTime}</span><span className="flex items-center gap-1 font-bold text-[#b9adff]">Explore <ArrowUpRight size={14} /></span></div>
                </Link>;
              })}
            </div>
            {groupIndex < Math.ceil(Math.min(visibleCount, filtered.length) / 6) - 1 && <AdsterraBanner468 placement={`home-feed-${groupIndex}`} />}
          </div>
        ))}
      </div>
      {visibleCount < filtered.length && <div className="mt-9 flex flex-col items-center gap-3"><p className="text-xs text-[#858ba0]">Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} results</p><button onClick={() => setVisibleCount((count) => count + 24)} className="secondary-btn">Load 24 more questions <ArrowUpRight size={14} /></button></div>}
      </> : <div className="rounded-2xl border border-white/10 bg-white/[.025] py-16 text-center"><Search className="mx-auto mb-3 text-[#858ba0]" size={25} /><p className="font-semibold">No questions found</p><p className="mt-2 text-sm text-[#9298ad]">Try another search or category.</p><button onClick={() => { setSearch(""); setActive("All"); setVisibleCount(24); }} className="mt-4 text-sm font-semibold text-[#b9adff]">Clear filters</button></div>}
    </section>
  );
}
