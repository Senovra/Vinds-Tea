"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { useMotionOk } from "@/hooks/useMotionOk";
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

export function ProcessDial() {
  const { process } = home;
  const stages = process.stages;
  const n = stages.length;
  const step = 360 / n;
  const ok = useMotionOk();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -(n - 1) * step]);
  const [idx, setIdx] = useState(0);
  const [deg, setDeg] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setIdx(Math.min(n - 1, Math.round(v * (n - 1))));
    setDeg(Math.round(v * (n - 1) * step));
  });

  if (!ok) {
    return (
      <section className="bg-night px-6 py-24 text-ivory">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-6xl">{process.title.replace(/\*/g, "")}</h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-3">
            {stages.map((s, i) => (
              <li key={s} className="border-t border-gold/50 pt-4">
                <span className="font-display text-5xl text-lime">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 text-sm uppercase tracking-[0.3em]">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative bg-night text-ivory" style={{ height: `${n * 80}vh` }}>
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#1f4a2a_0%,#08140c_68%)]">
        <div className="absolute inset-x-0 top-24 flex justify-between px-6 text-xs uppercase tracking-[0.4em] md:px-[8vw]">
          <span className="text-lime">{process.eyebrow} · Scroll to turn</span>
          <span className="font-mono text-gold">{String(deg).padStart(3, "0")}°</span>
        </div>

        <div className="relative h-[min(72vh,86vw)] w-[min(72vh,86vw)] rounded-full border border-gold/30">
          <div className="absolute inset-[9%] rounded-full border border-dashed border-ivory/15" />
          <div className="absolute inset-[22%] rounded-full border border-lime/20" />

          <motion.div style={{ rotate }} className="absolute inset-0">
            {stages.map((s, i) => (
              <div
                key={s}
                className="absolute inset-0"
                style={{ transform: `rotate(${i * step}deg)` }}
              >
                <span
                  className={cn(
                    "absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.3em] backdrop-blur-md transition-colors duration-500",
                    i === idx
                      ? "border-lime bg-leaf text-white"
                      : "border-ivory/20 bg-night/60 text-ivory/70"
                  )}
                >
                  {String(i + 1).padStart(2, "0")} {s}
                </span>
              </div>
            ))}
          </motion.div>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35 }}
              >
                <p className="outline-text font-display text-[22vmin] leading-none text-lime/70">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display text-5xl md:text-7xl">{stages[idx]}</h3>
                <p className="mx-auto mt-3 max-w-[16rem] text-sm text-ivory/70">
                  [Placeholder] Stage description.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="absolute bottom-8">
          <PlaceholderTag label={process.note} />
        </div>
      </div>
    </section>
  );
}