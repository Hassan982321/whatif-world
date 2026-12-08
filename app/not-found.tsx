import Link from "next/link";
import { ArrowLeft, Orbit } from "lucide-react";

export default function NotFound() {
  return <main className="container flex min-h-[65vh] flex-col items-center justify-center text-center"><span className="brand-mark mb-6"><Orbit size={22} /></span><p className="text-xs font-bold uppercase tracking-[.18em] text-[#b9adff]">Lost in the possibilities?</p><h1 className="display mt-3 text-6xl font-bold tracking-[-.06em]">404</h1><p className="mt-3 text-sm text-[#9298ad]">This page doesn't exist in this universe.</p><Link href="/" className="primary-btn mt-7"><ArrowLeft size={15} /> Back to home</Link></main>;
}
