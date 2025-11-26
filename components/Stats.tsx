"use client";
import CountUp from "react-countup";

const stats = [
  { label: "Snippets", value: 50, suffix: "+" },
  { label: "Languages", value: 2 },
  { label: "Free", value: 100, suffix: "%" },
  { label: "Active Dev", value: 1, suffix: "x" },
];

export function Stats() {
  return (
    <section className="px-6 py-16 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-xl p-6 text-center">
              <div className="text-3xl font-semibold">
                <CountUp end={s.value} duration={1.2} />{s.suffix ?? ""}
              </div>
              <div className="mt-1 text-sm text-white/70">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

