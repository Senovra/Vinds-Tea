"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Button } from "@/components/ui/Button";
import { useMotionOk } from "@/hooks/useMotionOk";
import { home } from "@/content/home";

type Pillar = (typeof home.pillars)[number];

function Panel({ p, total }: { p: Pillar; total: number }) {
  return (
    <div className="relative h-full w-screen shrink-0 overflow-hidden">
      <CloudinaryImage slot={p.slot} fill sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/40 to-night/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-night/80 to-transparent" />
      <span
        aria-hidden="true"
        className="outline-text absolute -right-4 top-1/2 -translate-y-1/2 font-display text-[40vw] leading-none text-ivory/25"
      >
        {p.n}
      </span>
      <div className="relative flex h-full items-end px-6 pb-24 md:items-center md:px-[8vw] md:pb-0">
        <div className="max-w-xl text-ivory">
          <p className="text-xs uppercase tracking-[0.4em] text-lime">
            {p.n} / {String(total).padStart(2, "0")}
          </p>
          <h3 className="mt-4 font-display text-7xl md:text-9xl">{p.title}</h3>
          <div className="glass-card mt-8 rounded-2xl p-6">
            <p className="text-ivory/85">{p.text}</p>
            <div className="mt-3">
              <PlaceholderTag label="Copy: client to supply" />
            </div>
          </div>
          <div className="mt-8">
            <Button href="/operations">See operations</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HorizontalShowcase() {
  const ok = useMotionOk();
  const ref = useRef<HTMLElement>(null);
  const n = home.pillars.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${((n - 1) / n) * 100}%`]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setIdx(Math.min(n - 1, Math.round(v * (n - 1))))
  );

  if (!ok) {
    return (
      <section className="bg-night">
        {home.pillars.map((p) => (
          <div key={p.n} className="h-[90vh]">
            <Panel p={p} total={n} />
          </div>
        ))}
      </section>
    );
  }

  return (
    <section ref={ref} className="relative bg-night" style={{ height: `${n * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ x, width: `${n * 100}vw` }} className="flex h-full">
          {home.pillars.map((p) => (
            <Panel key={p.n} p={p} total={n} />
          ))}
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 top-24 flex items-center justify-between px-6 text-xs uppercase tracking-[0.4em] text-ivory md:px-[8vw]">
          <span>{home.capabilities.eyebrow}</span>
          <span>
            Scroll to explore · {String(idx + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
        </div>
        <div className="absolute inset-x-6 bottom-8 h-px bg-ivory/20 md:inset-x-[8vw]">
          <motion.div style={{ width: bar }} className="h-px bg-gradient-to-r from-leaf to-gold" />
        </div>
      </div>
    </section>
  );
}