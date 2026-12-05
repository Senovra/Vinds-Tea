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
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

const TICKS =
  "repeating-conic-gradient(from 0deg, rgb(247 248 242 / 0.4) 0deg 0.5deg, transparent 0.5deg 5deg)";
const RING_MASK = "radial-gradient(farthest-side, transparent calc(100% - 12px), #000 calc(100% - 12px))";

export function ProcessDial() {
  const { process } = home;
  const stages = process.stages;
  const n = stages.length;
  const step = 360 / n;
  const ok = useMotionOk();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -(n - 1) * step]);
  const counter = useTransform(scrollYProgress, [0, 1], [0, (n - 1) * step * 0.4]);
  const [idx, setIdx] = useState(0);
  const [deg, setDeg] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setIdx(Math.min(n - 1, Math.round(v * (n - 1))));
    setDeg(Math.round(v * (n - 1) * step));
  });

  if (!ok) {
    return (
      <section data-tone="dark" className="bg-ink px-5 py-24 text-ivory md:px-10">
        <div className="mx-auto max-w-[1600px]">
          <h2 className="font-display text-[clamp(2.5rem,6vw,6rem)] tracking-[-0.03em]">
            {process.title.replace(/\*/g, "")}
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-2">
            {stages.map((s, i) => (
              <li key={s.title} className="border-t border-ivory/20 pt-5">
                <span className="label text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-4xl">{s.title}</h3>
                <p className="mt-3 max-w-md text-ivory/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  const stage = stages[idx];

  return (
    <section ref={ref} data-tone="dark" className="relative bg-ink text-ivory" style={{ height: `${n * 75}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden bg-[radial-gradient(circle_at_72%_50%,rgb(70_157_50/0.22),transparent_55%)]">
        <div className="mx-auto grid h-full max-w-[1600px] items-center gap-4 px-5 pt-24 md:grid-cols-[1fr_1.1fr] md:gap-10 md:px-10 md:pt-0">
          {/* Text */}
          <div className="order-2 md:order-1">
            <p className="label text-lime">{process.eyebrow} · Scroll to turn</p>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,3.2vw,3rem)] leading-none tracking-[-0.03em] text-ivory/60">
              {process.title.replace(/\*/g, "")}
            </h2>
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.4 }}
                className="mt-6 md:mt-10"
              >
                <p className="outline-text font-display text-[clamp(4rem,12vw,11rem)] leading-[0.85] text-ivory/60">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.95] tracking-[-0.035em]">
                  {stage.title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-ivory/75 md:text-lg">
                  {stage.text}
                </p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-6 flex items-center gap-6 md:mt-10">
              <span className="font-mono text-xs tracking-[0.18em] text-gold">
                {String(deg).padStart(3, "0")}°
              </span>
              <span className="h-px w-24 bg-ivory/20">
                <span
                  className="block h-px bg-gold transition-all duration-300"
                  style={{ width: `${((idx + 1) / n) * 100}%` }}
                />
              </span>
              <span className="label text-ivory/60">
                {String(idx + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </span>
            </div>
            <p className="label mt-6 hidden max-w-xs leading-relaxed text-ivory/40 md:block">{process.note}</p>
          </div>

          {/* Dial */}
          <div className="order-1 flex justify-center md:order-2">
            <div className="relative h-[min(44vh,80vw)] w-[min(44vh,80vw)] md:h-[min(78vh,44vw)] md:w-[min(78vh,44vw)]">
              <motion.div
                aria-hidden="true"
                style={{ rotate: counter, background: TICKS, WebkitMask: RING_MASK, mask: RING_MASK }}
                className="absolute inset-[4%] rounded-full"
              />
              <div className="absolute inset-0 rounded-full border border-gold/30" />

              <motion.div style={{ rotate }} className="absolute inset-0">
                {stages.map((s, i) => (
                  <div key={s.title} className="absolute inset-0" style={{ transform: `rotate(${i * step}deg)` }}>
                    <span
                      className={cn(
                        "label absolute left-1/2 top-0 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border transition-colors duration-500",
                        i === idx
                          ? "border-lime bg-leaf text-ink"
                          : "border-ivory/25 bg-ink text-ivory/60"
                      )}
                    >
                      {i + 1}
                    </span>
                  </div>
                ))}
              </motion.div>

              <div className="absolute inset-[15%] overflow-hidden rounded-full bg-ink-2">
                <AnimatePresence>
                  <motion.div
                    key={idx}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.2, rotate: -5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <CloudinaryImage slot={stage.slot} fill sizes="45vw" />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-ivory/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}