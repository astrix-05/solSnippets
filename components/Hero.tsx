"use client";
import { motion } from "framer-motion";
import { ArrowRight, Code2 } from "lucide-react";
import Link from "next/link";
import { Particles } from "./Particles";

const rotatingSnippets = [
  `// Connect wallet (TypeScript)\nconst provider = window.solana;\nawait provider.connect();`,
  `// Transfer SOL (Rust)\ninvoke(\n  &system_instruction::transfer(&from, &to, lamports),\n  &account_infos\n);`,
  `// Create token (TypeScript)\nconst mint = await createMint(connection, payer, authority, null, 9);`,
];

export function Hero() {
  return (
    <section className="relative z-10 px-6 pt-28 pb-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="absolute inset-0">
          <Particles />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs text-white/80 glass">
            <Code2 className="h-4 w-4 text-[var(--violet)]" /> SolSnippets for
            Solana
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-6xl">
            Stop Rewriting Boilerplate. Start Building.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            50+ battle-tested Solana code snippets. Free forever.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="#snippets"
              className="rounded-full bg-[var(--purple)] px-6 py-3 text-sm font-medium text-white shadow-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[var(--violet)]"
              aria-label="Browse SolSnippets"
            >
              Browse Snippets
            </Link>
            <Link
              href="#extension"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white/90 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-[var(--violet)]"
              aria-label="Get VS Code Extension"
            >
              Get VS Code Extension
              <ArrowRight className="ml-2 inline h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        <div className="mx-auto mt-12 max-w-4xl">
          <AnimatedSnippet />
        </div>
      </div>
    </section>
  );
}

function AnimatedSnippet() {
  return (
    <motion.pre
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6 }}
      className="glass rounded-xl p-6 text-sm text-white/90"
      aria-label="Animated code snippet preview"
    >
      <motion.code
        className="block font-mono whitespace-pre leading-relaxed"
        variants={{}}
      >
        {rotatingSnippets.map((s, idx) => (
          <motion.span
            key={idx}
            className="block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: idx * 2, duration: 0.8 }}
          >
            {s}
          </motion.span>
        ))}
      </motion.code>
    </motion.pre>
  );
}
