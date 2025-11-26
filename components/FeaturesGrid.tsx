import { Code2, Database, ShieldCheck, WifiOff, Github, Users } from "lucide-react";

const features = [
  { icon: Code2, title: "VS Code Integration", desc: "Insert snippets instantly from your editor." },
  { icon: Database, title: "Dual Language", desc: "Rust and TypeScript coverage for client + on-chain." },
  { icon: ShieldCheck, title: "Battle-Tested Code", desc: "Patterns used across real projects." },
  { icon: WifiOff, title: "Offline Access", desc: "No connection? Snippets still available." },
  { icon: Github, title: "Open Source Forever", desc: "MIT licensed. Use anywhere." },
  { icon: Users, title: "Community Driven", desc: "PRs welcome. Shape the library." },
];

export function FeaturesGrid() {
  return (
    <section className="px-6 py-16 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="hover-lift glass rounded-xl p-6">
              <f.icon className="h-6 w-6 text-[var(--purple)]" />
              <div className="mt-3 text-lg font-semibold">{f.title}</div>
              <p className="mt-1 text-sm text-white/70">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

