"use client";
import useSWR from "swr";
import Link from "next/link";
import { Star, Twitter, MessageCircle } from "lucide-react";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function CTA() {
  const { data } = useSWR("/api/github-stars", fetcher, { revalidateOnFocus: false });
  const stars = data?.stars ?? "—";
  const repo = data?.repo ?? "vercel/next.js";
  return (
    <section className="px-6 py-16 md:px-12">
      <div className="mx-auto max-w-6xl text-center">
        <div className="glass inline-flex items-center gap-3 rounded-full px-4 py-2 text-sm">
          <Star className="h-4 w-4 text-yellow-400" /> Star on GitHub
          <span className="rounded-full bg-white/10 px-2 py-0.5">{stars}</span>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <Link href={`https://github.com/${repo}`} target="_blank" className="rounded-full bg-[var(--purple)] px-6 py-3 text-sm font-medium text-white">Star on GitHub</Link>
          <Link href="https://twitter.com/intent/tweet?text=Check%20out%20SolSnippets" target="_blank" className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white/90"><Twitter className="inline h-4 w-4"/> Share on Twitter</Link>
          <Link href="#discord" className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white/90"><MessageCircle className="inline h-4 w-4"/> Join Discord</Link>
        </div>
      </div>
    </section>
  );
}

