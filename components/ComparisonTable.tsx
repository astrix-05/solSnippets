import { Check, X } from "lucide-react";

const rows = [
  { label: "VS Code Integration", sol: true, cookbook: false, anchor: false, gists: false },
  { label: "Offline Access", sol: true, cookbook: false, anchor: false, gists: false },
  { label: "Battle-Tested", sol: true, cookbook: true, anchor: true, gists: mixed() },
  { label: "Dual Language", sol: true, cookbook: true, anchor: false, gists: mixed() },
];

function mixed(): boolean | null { return null; }

export function ComparisonTable() {
  return (
    <section className="px-6 py-16 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="sticky top-0 z-20 glass rounded-t-xl">
          <div className="grid grid-cols-5 gap-2 p-4 text-sm">
            <div />
            <div className="font-semibold">SolSnippets</div>
            <div>Solana Cookbook</div>
            <div>Anchor Docs</div>
            <div>GitHub Gists</div>
          </div>
        </div>
        <div className="glass rounded-b-xl">
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-5 items-center gap-2 border-t border-white/10 p-4 text-sm">
              <div className="font-medium">{r.label}</div>
              {renderCell(r.sol)}
              {renderCell(r.cookbook)}
              {renderCell(r.anchor)}
              {renderCell(r.gists)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function renderCell(val: boolean | null) {
  if (val === null) return <span className="text-white/70">Depends</span>;
  return val ? (
    <span className="inline-flex items-center gap-1 text-[var(--violet)]"><Check className="h-4 w-4"/>Yes</span>
  ) : (
    <span className="inline-flex items-center gap-1 text-red-400"><X className="h-4 w-4"/>No</span>
  );
}
