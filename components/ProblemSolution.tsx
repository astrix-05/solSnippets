"use client";
import { motion } from "framer-motion";
import { Bug, Lightbulb, Clock, Rocket } from "lucide-react";
import CountUp from "react-countup";

export function ProblemSolution() {
  return (
    <section className="px-6 py-16 md:px-12">
      <div className="mx-auto max-w-6xl grid gap-8 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="glass rounded-xl p-6"
        >
          <h2 className="text-xl font-semibold">The Problem</h2>
          <ul className="mt-4 space-y-3 text-white/80">
            <li className="inline-flex items-center gap-2"><Bug className="h-4 w-4 text-[var(--purple)]"/> Rewriting boilerplate for every Solana project</li>
            <li className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-[var(--purple)]"/> Wasted hours searching docs and gists</li>
          </ul>
          <div className="mt-6 text-sm text-white/70">Save <span className="font-semibold text-white"><CountUp end={60} duration={1.2}/></span> min per project</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="glass rounded-xl p-6"
        >
          <h2 className="text-xl font-semibold">The Solution</h2>
          <ul className="mt-4 space-y-3 text-white/80">
            <li className="inline-flex items-center gap-2"><Lightbulb className="h-4 w-4 text-[var(--violet)]"/> 50+ battle-tested snippets (Rust + TypeScript)</li>
            <li className="inline-flex items-center gap-2"><Rocket className="h-4 w-4 text-[var(--violet)]"/> VS Code integration and offline access</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

