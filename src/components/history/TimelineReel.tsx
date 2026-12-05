"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { useMotionOk } from "@/hooks/useMotionOk";
import { cn } from "@/lib/utils";

export type Milestone = { year: string; title: string; text: string; slot: string };

const EASE = [0.76, 0, 0.24, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

function YearRoll({ value }: { value: string }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={value + Math.random()}
        className="flex"
        aria-label={value}
        initial="hidden"
        animate="show"
        exit="out"
        variants={{ show: { transition: { staggerChildren: 0.06 } }, out: { transition: { staggerChildren: 0.03 } } }}
      >
        {value.split("").map((ch, i) => (
          <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em]">
            <motion.span
              className="inline-block"
              variants={{ hidden: { y: "105%" }, show: { y: "0%" }, out: { y: "-105%" } }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              {ch}
            </motion.span>
          </span>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}

export function TimelineReel({ milestones }: { milestones: readonly Milestone[] }) {
  const ok = useMotionOk();
  const n = milestones.length;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(p, "change", (v) => setIdx(Math.max(0, Math.min(n - 1, Math.floor(v * n)))));
  const fill = useTransform(p, [0, 1], ["0%", "100%"]);

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const start = el.getBoundingClientRect().top + window.scrollY;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: start + total * ((i + 0.5) / n), behavior: ok ? "smooth" : "auto" });
  };

  if (n === 0) return null;

  if (!ok) {
    return (
      <section data-tone="light" className="bg-ivory px-5 py-24 text-ink md:px-10">
        <ol className="mx-auto max-w-4xl space-y-16">
          {milestones.map((m) => (
            <li key={m.title} className="border-t border-ink/15 pt-6">
              <p className="font-display text-6xl">{m.year}</p>
              <h2 className="mt-3 font-display text-3xl">{m.title}</h2>
              <p className="mt-3 text-ink/75">{m.text}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  const m = milestones[idx];

  return (
    <section ref={ref} data-tone="dark" className="relative bg-ink text-ivory" style={{ height: `${n * 110}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.div
            key={idx}
            className="absolute inset-0"
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 1, transition: { duration: 1.2 } }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            <CloudinaryImage slot={m.slot} fill sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-shade/90 via-shade/30 to-shade/60" />
          </motion.div>
        </AnimatePresence>

        <div className="relative flex h-full flex-col justify-between px-5 pb-10 pt-28 md:px-10 md:pb-14 md:pt-32">
          <div className="label flex justify-between">
            <span>History</span>
            <span>
              {pad(idx + 1)} / {pad(n)}
            </span>
          </div>
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div className="font-display text-[clamp(5rem,20vw,20rem)] leading-[0.82] tracking-[-0.05em]">
              <YearRoll value={m.year} />
            </div>
            <div className="glass-card w-full max-w-md p-6 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="font-display text-3xl tracking-[-0.02em] md:text-4xl">{m.title}</h2>
                  <p className="mt-3 text-ivory/80">{m.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <nav aria-label="Timeline" className="absolute right-4 top-1/2 hidden -translate-y-1/2 md:right-8 md:block">
          <ol className="relative space-y-5 border-l border-ivory/20 pl-5">
            <motion.span aria-hidden="true" className="absolute -left-px top-0 w-px bg-lime" style={{ height: fill }} />
            {milestones.map((x, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => jump(i)}
                  aria-current={i === idx}
                  className={cn(
                    "label block transition-all duration-300",
                    i === idx ? "translate-x-1 text-lime" : "text-ivory/50 hover:text-ivory"
                  )}
                >
                  {x.year}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}