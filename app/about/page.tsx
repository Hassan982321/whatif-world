import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Lightbulb, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About WhatIf World",
  description: "Learn about WhatIf World, an educational destination for curious minds exploring science, space, technology, humanity, history, and possible futures.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About WhatIf World",
    description: "Our mission is to make curiosity, thoughtful questions, and clear explanations accessible to everyone.",
    type: "website",
    url: "/about/"
  }
};

const values = [
  { icon: Lightbulb, title: "Curiosity first", text: "We start with questions that make you pause, wonder, and look at familiar things in a new way." },
  { icon: Compass, title: "Explore thoughtfully", text: "We separate scientific ideas from speculation and aim to make complex topics approachable." },
  { icon: Sparkles, title: "Imagine freely", text: "Thought experiments help us explore possibilities, understand trade-offs, and think beyond the ordinary." }
];

export default function AboutPage() {
  return (
    <main className="container max-w-[900px] py-16 sm:py-24">
      <div className="eyebrow"><span className="eyebrow-dot" /> The story behind the questions</div>
      <h1 className="display mt-7 text-5xl font-semibold leading-tight tracking-[-.06em] sm:text-7xl">A little wonder<br />goes a <span className="gradient-text">long way.</span></h1>
      <p className="mt-7 max-w-2xl text-lg leading-8 text-[#a0a6b9]">WhatIf World is a place for curious minds. We take the questions that begin with two simple words—“what if”—and use them to explore science, space, humanity, history, and the future.</p>
      <div className="my-14 grid gap-4 sm:grid-cols-3">{values.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl border border-white/10 bg-white/[.025] p-6"><span className="card-icon mb-5"><Icon size={20} /></span><h2 className="display text-lg font-semibold">{title}</h2><p className="mt-3 text-sm leading-7 text-[#9298ad]">{text}</p></div>)}</div>
      <div className="rounded-2xl border border-[#a99aff]/20 bg-[linear-gradient(110deg,rgba(155,135,255,.1),rgba(112,225,239,.05))] p-7 sm:p-10"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#b9adff]">Our simple belief</p><h2 className="display mt-4 text-3xl font-semibold tracking-[-.04em]">The best answers begin with better questions.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-[#a0a6b9]">Whether you're exploring a scientific possibility or imagining a different future, we hope every visit leaves you with something new to think about.</p><Link href="/#explore" className="primary-btn mt-7">Start exploring <ArrowRight size={15} /></Link></div>
    </main>
  );
}
