"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Highlight, themes } from "prism-react-renderer";
import { Copy } from "lucide-react";

const TS_SNIPPETS: Record<string, string> = {
  "Wallet Connection": `import { Connection } from '@solana/web3.js'\nconst connect = async () => {\n  const provider = (window as any).solana;\n  if (!provider) throw new Error('Phantom not installed');\n  const { publicKey } = await provider.connect();\n  console.log(publicKey.toBase58());\n}`,
  "Transfer SOL": `import { SystemProgram, sendAndConfirmTransaction, Transaction, Keypair, PublicKey } from '@solana/web3.js'\nexport async function transferSOL(from: Keypair, to: PublicKey, lamports: number, connection: Connection) {\n  const ix = SystemProgram.transfer({ fromPubkey: from.publicKey, toPubkey: to, lamports });\n  const tx = new Transaction().add(ix);\n  await sendAndConfirmTransaction(connection, tx, [from]);\n}`,
  "Create Token": `import { createMint } from '@solana/spl-token'\nconst mint = await createMint(connection, payer, authority, null, 9)`,
  "Mint NFT": `// Anchor/Metaplex mint example (simplified)\n// ...`,
  PDA: `import { PublicKey } from '@solana/web3.js'\nconst [pda] = PublicKey.findProgramAddressSync([Buffer.from('seed')], new PublicKey('Program1111111111111111111111111111111111'))`,
};

const RUST_SNIPPETS: Record<string, string> = {
  "Wallet Connection": `// Rust typically via client; omitted`,
  "Transfer SOL": `use solana_program::{system_instruction, program::invoke};\ninvoke(&system_instruction::transfer(&from, &to, lamports), &account_infos)?;`,
  "Create Token": `// spl-token program CPI...`,
  "Mint NFT": `// metaplex token metadata CPI...`,
  PDA: `use solana_program::pubkey::Pubkey;\nlet (pda, bump) = Pubkey::find_program_address(&[b"seed"], &program_id);`,
};

const TABS = ["Wallet Connection", "Transfer SOL", "Create Token", "Mint NFT", "PDA"] as const;

export function CodePreview() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("Wallet Connection");
  const [lang, setLang] = useState<"ts" | "rust">("ts");
  const code = (lang === "ts" ? TS_SNIPPETS : RUST_SNIPPETS)[activeTab];
  const reduce = useReducedMotion();

  return (
    <section id="snippets" className="px-6 py-16 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <div className="flex gap-2" role="tablist" aria-label="Code tabs">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`rounded-full px-3 py-2 text-sm ${
                  activeTab === t ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5"
                }`}
                role="tab"
                aria-selected={activeTab === t}
                aria-controls={`panel-${t.replace(/\s/g, "-")}`}
                id={`tab-${t.replace(/\s/g, "-")}`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang("ts")}
              className={`rounded-full px-3 py-2 text-sm ${lang === "ts" ? "bg-white/10" : "hover:bg-white/5"}`}
              aria-pressed={lang === "ts"}
            >
              TypeScript
            </button>
            <button
              onClick={() => setLang("rust")}
              className={`rounded-full px-3 py-2 text-sm ${lang === "rust" ? "bg-white/10" : "hover:bg-white/5"}`}
              aria-pressed={lang === "rust"}
            >
              Rust
            </button>
          </div>
        </div>

        <motion.div
          key={activeTab + lang}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={reduce ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="relative mt-6"
          role="tabpanel"
          aria-labelledby={`tab-${activeTab.replace(/\s/g, "-")}`}
          id={`panel-${activeTab.replace(/\s/g, "-")}`}
        >
          <button
            onClick={() => navigator.clipboard.writeText(code)}
            className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-md border border-white/15 bg-black/20 px-3 py-1 text-xs text-white/80 hover:bg-white/10"
            aria-label="Copy code"
          >
            <Copy className="h-3.5 w-3.5" /> Copy
          </button>
          <div className="glass overflow-hidden rounded-xl">
            <Highlight theme={themes.nightOwl} code={code} language={lang === "ts" ? "tsx" : "rust"}>
              {({ className, style, tokens, getLineProps, getTokenProps }) => (
                <pre className={`${className} m-0 p-5 text-sm`} style={style}>
                  {tokens.map((line, i) => (
                    <div key={i} {...getLineProps({ line })}>
                      {line.map((token, j) => (
                        <span key={j} {...getTokenProps({ token })} />
                      ))}
                    </div>
                  ))}
                </pre>
              )}
            </Highlight>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
