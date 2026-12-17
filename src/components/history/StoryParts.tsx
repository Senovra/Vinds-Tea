"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { useMotionOk } from "@/hooks/useMotionOk";
import { cn } from "@/lib/utils";
import type { Block, Fact } from "@/content/story";

export const pad = (n: number) => String(n).padStart(2, "0");
export const typo = (s: string) => s.replace(/'/g, "’");

const DROP =
  "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-serif first-letter:text-[3.6em] first-letter:leading-[0.78] first-letter:text-gold";

export function Blk({ b, drop }: { b: Block; drop?: boolean }) {
  if (typeof b === "string") return <p className={cn(drop && DROP)}>{typo(b)}</p>;
  return (
    <div>
      {b.sub && <p className="label mb-2 text-gold">{b.sub}</p>}
      <ul className="space-y-[0.5em]">
        {b.list.map((i) => (
          <li key={i} className="flex gap-3">
            <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-gold" />
            <span>{typo(i)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// A figure that counts up when its page is in view.
export function FactItem({ f, active }: { f: Fact; active: boolean }) {
  const ok = useMotionOk();
  const [v, setV] = useState(ok ? 0 : f.to);
  useEffect(() => {
    if (!ok) {
      setV(f.to);
      return;
    }
    if (!active) return;
    const c = animate(0, f.to, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (x) => setV(Math.round(x)),
    });
    return () => c.stop();
  }, [active, ok, f.to]);
  return (
    <div className="flex items-baseline gap-4 border-t border-ivory/20 pt-3">
      <p className="min-w-[8.5rem] font-display text-[clamp(1.3rem,3.4vh,2.2rem)] leading-none tracking-[-0.03em] tabular-nums">
        {f.prefix}
        {v.toLocaleString("en-US")}
        {f.suffix}
      </p>
      <p className="text-[11px] leading-snug text-ivory/65">{f.label}</p>
    </div>
  );
}

export function InViewFacts({ facts }: { facts: readonly Fact[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  return (
    <div ref={ref} className="mt-10 grid max-w-xl gap-5">
      {facts.map((f) => (
        <FactItem key={f.label} f={f} active={inView} />
      ))}
    </div>
  );
}