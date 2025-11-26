import Link from "next/link";
import { Github, BookOpen, Heart, ShieldCheck, Twitter, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="px-6 pb-12 pt-16 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <div className="text-lg font-semibold">SolSnippets</div>
            <p className="mt-2 text-sm text-white/70">Made with <Heart className="inline h-4 w-4 text-[var(--violet)]" /> for Solana developers</p>
          </div>
          <div className="flex gap-6">
            <div>
              <div className="text-sm font-medium">Links</div>
              <ul className="mt-2 space-y-2 text-sm text-white/80">
                <li><Link href="#docs" className="hover:underline inline-flex items-center gap-2"><BookOpen className="h-4 w-4"/> Documentation</Link></li>
                <li><Link href="https://github.com/" target="_blank" className="hover:underline inline-flex items-center gap-2"><Github className="h-4 w-4"/> GitHub</Link></li>
                <li><Link href="#contributing" className="hover:underline">Contributing</Link></li>
                <li className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4"/> MIT License</li>
              </ul>
            </div>
            <div>
              <div className="text-sm font-medium">Social</div>
              <ul className="mt-2 space-y-2 text-sm text-white/80">
                <li><Link href="https://twitter.com/" target="_blank" className="hover:underline inline-flex items-center gap-2"><Twitter className="h-4 w-4"/> Share on Twitter</Link></li>
                <li><Link href="#discord" className="hover:underline inline-flex items-center gap-2"><MessageCircle className="h-4 w-4"/> Join Discord</Link></li>
              </ul>
            </div>
          </div>
          <div className="text-sm text-white/60">© {new Date().getFullYear()} SolSnippets. Open source forever.</div>
        </div>
      </div>
    </footer>
  );
}

