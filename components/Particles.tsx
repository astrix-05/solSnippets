"use client";
import { useMemo } from "react";
import { useReducedMotion } from "framer-motion";

function pr(n: number) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export function Particles() {
  const prefersReduced = useReducedMotion();
  const dots = useMemo(() => Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: pr(i) * 100,
    top: pr(i + 1) * 100,
    size: pr(i + 2) * 2 + 1,
    delay: pr(i + 3) * 6,
  })), []);
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {dots.map((d) => (
        <span
          key={d.id}
          className="absolute rounded-full bg-white/20"
          style={{
            left: `${d.left.toFixed(2)}%`,
            top: `${d.top.toFixed(2)}%`,
            width: `${d.size.toFixed(2)}px`,
            height: `${d.size.toFixed(2)}px`,
            animation: prefersReduced
              ? undefined
              : `float ${(4 + d.delay).toFixed(2)}s ease-in-out ${d.delay.toFixed(2)}s infinite alternate`,
          }}
        />
      ))}
    </div>
  );
}
