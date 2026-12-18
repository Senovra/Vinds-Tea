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

// Longer labels get smaller type so they always fit.
const yearSize = (s: string) =>
  s.length <= 5
    ? "text-[clamp(4.5rem,15vw,14rem)]"
    : s.length <= 9
      ? "text-[clamp(3.25rem,10vw,9rem)]"
      : "text-[clamp(2.75rem,7vw,6.5rem)]";

function YearRoll({ value, k }: { value: string; k: number }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={k}
        aria-label={value}
        className="flex flex-wrap gap-x-[0.28em]"
        initial="hidden"
        animate="show"
        exit="out"
        variants={{
          show: { transition: { staggerChildren: 0.05 } },
          out: { transition: { staggerChildren: 0.025 } },
        }}
      >
        {value.split(" ").map((word, wi) => (
          <span key={wi} aria-hidden="true" className="flex">
            {word.split("").map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="inline-block"
                  variants={{ hidden: { y: "105%" }, show: { y: "0%" }, out: { y: "-105%" } }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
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
            <div className="absolute inset-0 bg-gradient-to-t from-shade/90 via-shade/35 to-shade/60" />
          </motion.div>
        </AnimatePresence>

        <div className="relative flex h-full flex-col justify-between px-5 pb-8 pt-24 md:px-10 md:pb-12 md:pt-28">
          <div>
            <div className="label flex justify-between">
              <span>History</span>
              <span>
                {pad(idx + 1)} / {pad(n)}
              </span>
            </div>
            <nav aria-label="Timeline" className="mt-5">
              <ol className="flex gap-3 overflow-x-auto md:gap-8 [scrollbar-width:none]">
                {milestones.map((x, i) => (
                  <li key={i} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => jump(i)}
                      aria-current={i === idx}
                      className={cn(
                        "label block pb-2 transition-colors duration-300",
                        i === idx ? "text-lime" : "text-ivory/55 hover:text-ivory"
                      )}
                    >
                      <span className="hidden md:inline">{x.year}</span>
                      <span className="md:hidden">{pad(i + 1)}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <div className="relative h-px bg-ivory/25">
                <motion.span aria-hidden="true" className="absolute inset-y-0 left-0 bg-lime" style={{ width: fill }} />
              </div>
            </nav>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className={cn("min-w-0 font-display leading-[0.85] tracking-[-0.05em] lg:flex-1", yearSize(m.year))}>
              <YearRoll value={m.year} k={idx} />
            </div>
            <div className="glass-card w-full p-5 md:p-7 lg:w-[26rem] lg:shrink-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="font-display text-2xl tracking-[-0.02em] md:text-4xl">{m.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/85 md:text-base">{m.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}