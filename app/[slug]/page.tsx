import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock3, Sparkles } from "lucide-react";
import { allQuestions } from "@/lib/expanded-questions";
import { AdsterraNativeBanner, AdsterraBanner468, AdsterraSideBanner } from "@/components/adsterra-ads";

export function generateStaticParams() {
  return allQuestions.map((question) => ({ slug: question.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const question = allQuestions.find((item) => item.slug === slug);
  if (!question) return {};
  return {
    title: question.title,
    description: `${question.excerpt} ${question.intro}`.slice(0, 155),
    keywords: [question.title, `what if ${question.category.toLowerCase()}`, question.category, "thought experiment", "what if questions"],
    alternates: { canonical: `/${question.slug}/` },
    openGraph: { title: question.title, description: `${question.excerpt} ${question.intro}`.slice(0, 200), type: "article", url: `/${question.slug}/`, siteName: "WhatIf World" },
    twitter: { card: "summary", title: question.title, description: question.excerpt }
  };
}

export default async function QuestionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const question = allQuestions.find((item) => item.slug === slug);
  if (!question) notFound();
  const related = allQuestions.filter((item) => item.slug !== slug && item.category === question.category).slice(0, 3);
  const structuredData = [
    { "@context": "https://schema.org", "@type": "Article", headline: question.title, description: question.excerpt, mainEntityOfPage: `https://whatif-world.pages.dev/${question.slug}/`, author: { "@type": "Organization", name: "WhatIf World" }, publisher: { "@type": "Organization", name: "WhatIf World" }, articleSection: question.category, keywords: [question.category, "what if", "thought experiment"], wordCount: [question.intro, ...question.sections.map((section) => section.body), question.takeaway].join(" ").split(/\s+/).length },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://whatif-world.pages.dev/" }, { "@type": "ListItem", position: 2, name: question.category, item: "https://whatif-world.pages.dev/#categories" }, { "@type": "ListItem", position: 3, name: question.title, item: `https://whatif-world.pages.dev/${question.slug}/` }] },
    { "@context": "https://schema.org", "@type": "WebPage", name: question.title, description: question.excerpt, about: { "@type": "Thing", name: question.category }, isPartOf: { "@type": "WebSite", name: "WhatIf World", url: "https://whatif-world.pages.dev/" } }
  ];
  return (
    <main className="container relative max-w-[850px] pt-12 sm:pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Link href="/#explore" className="mb-10 inline-flex items-center gap-2 text-sm text-[#9ba1b5] transition hover:text-white"><ArrowLeft size={15} /> Back to explore</Link>
      <AdsterraBanner468 placement="detail-top" />
      <div className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#b9adff]"><Sparkles size={14} /> Thought experiment</div>
      <span className="pill">{question.category}</span>
      <h1 className="display mt-5 text-4xl font-semibold leading-[1.12] tracking-[-.055em] sm:text-6xl">{question.title}</h1>
      <div className="mt-6 flex items-center gap-2 text-xs text-[#81889d]"><Clock3 size={14} /> {question.readTime} <span className="mx-1">·</span> A WhatIf World exploration</div>
      <div className="my-10 rounded-2xl border border-[#a99aff]/20 bg-[radial-gradient(ellipse_at_80%_10%,rgba(112,225,239,.13),transparent_40%),linear-gradient(120deg,rgba(46,37,83,.65),rgba(16,20,35,.8))] p-7 sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[.15em] text-[#c6baff]">Imagine this</p>
        <p className="display mt-4 text-xl leading-relaxed text-[#e7e6f4] sm:text-2xl">{question.excerpt}</p>
      </div>
      <article className="article-content" itemScope itemType="https://schema.org/Article">
        <p className="text-lg leading-[1.9] text-[#d0d3df]">{question.intro}</p>
        {question.sections.map((section, index) => <section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p>{(index === 1 || index === 3) && <AdsterraBanner468 placement={`detail-mid-${index}`} />}</section>)}
        <div className="takeaway"><strong className="mb-2 block text-xs uppercase tracking-[.15em] text-[#8fe0df]">The big takeaway</strong>{question.takeaway}</div>
      </article>
      <AdsterraBanner468 placement="detail-after-article" />
      <AdsterraNativeBanner />
      <AdsterraSideBanner placement="detail-side" />
      <div className="section-line mt-12 pt-8">
        <p className="mb-5 text-xs font-bold uppercase tracking-[.16em] text-[#9298ad]">Keep exploring</p>
        {related.length ? <div className="grid gap-3 sm:grid-cols-2">{related.map((item) => <Link key={item.slug} href={`/${item.slug}/`} className="rounded-xl border border-white/10 bg-white/[.03] p-4 transition hover:border-[#a99aff]/40"><span className="text-[10px] font-bold uppercase tracking-wider text-[#b9adff]">{item.category}</span><span className="mt-2 block font-semibold leading-snug">{item.title}</span><span className="mt-3 flex items-center gap-1 text-xs text-[#9298ad]">Read thought experiment <ArrowRight size={12} /></span></Link>)}</div> : <Link href="/#explore" className="secondary-btn">Explore all questions <ArrowRight size={14} /></Link>}
      </div>
      <AdsterraBanner468 placement="detail-bottom" />
      <div className="pb-12 pt-10"><Link href="/#explore" className="secondary-btn"><ArrowLeft size={14} /> Explore more what-ifs</Link></div>
    </main>
  );
}
