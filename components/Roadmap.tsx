import { Calendar, CheckCircle2, CircleDashed } from "lucide-react";

const phases = [
  { title: "Phase 1", items: ["Core snippets", "VS Code MVP"], status: "done" },
  { title: "Phase 2", items: ["Rust expansion", "Offline cache"], status: "wip" },
  { title: "Phase 3", items: ["Community curation", "Docs site"], status: "next" },
];

export function Roadmap() {
  return (
    <section className="px-6 py-16 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 md:grid-cols-3">
          {phases.map((p) => (
            <div key={p.title} className="hover-lift glass rounded-xl p-6">
              <div className="flex items-center gap-2 text-lg font-semibold">
                <Calendar className="h-5 w-5 text-[var(--purple)]" /> {p.title}
              </div>
              <ul className="mt-3 space-y-2 text-sm text-white/80">
                {p.items.map((i) => (
                  <li key={i} className="inline-flex items-center gap-2">
                    {p.status === "done" ? (
                      <CheckCircle2 className="h-4 w-4 text-[var(--violet)]" />
                    ) : (
                      <CircleDashed className="h-4 w-4 text-white/50" />
                    )}
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

