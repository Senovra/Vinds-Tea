"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { OutlineWord } from "@/components/ui/OutlineWord";
import { useMotionOk } from "@/hooks/useMotionOk";
import { cn } from "@/lib/utils";

const SEEN = "vinds-seen";
const EASE = [0.76, 0, 0.24, 1] as const;
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function BrandLoader() {
  const ok = useMotionOk();
  const [phase, setPhase] = useState<"in" | "out" | "done">("in");
  const [count, setCount] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN) === "1";
      sessionStorage.setItem(SEEN, "1");
    } catch {}

    // Phase 1: the outline appears and holds. Phase 2: the water fills the letters.
    const outlineMs = ok ? (seen ? 900 : 1900) : 0;
    const fillMs = ok ? (seen ? 1500 : 2800) : 0;
    const minMs = outlineMs + fillMs;
    const maxMs = seen ? 4200 : 6500;
    const start = performance.now();
    let finished = false;
    let raf = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const loop = () => {
      if (finished) return;
      const t = Math.min(1, Math.max(0, (performance.now() - start - outlineMs) / Math.max(fillMs, 1)));
      setCount(Math.min(99, Math.round(inOut(t) * 99)));
      raf = requestAnimationFrame(loop);
    };

    const release = () => {
      setPhase(ok ? "out" : "done");
      document.documentElement.dataset.loaded = "1";
      window.dispatchEvent(new Event("vinds:loaded"));
    };

    const finish = (quick = false) => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      setCount(100);
      document.documentElement.style.overflow = "";
      if (!ok) return release();
      // Hold on the full word for a moment before the curtain opens.
      timers.push(setTimeout(release, quick ? 120 : 800));
    };

    document.documentElement.style.overflow = "hidden";
    raf = requestAnimationFrame(loop);
    timers.push(setTimeout(() => finish(), maxMs));

    const loaded = new Promise<void>((r) => {
      if (document.readyState === "complete") r();
      else window.addEventListener("load", () => r(), { once: true });
    });
    Promise.all([document.fonts?.ready ?? Promise.resolve(), loaded]).then(() => {
      timers.push(setTimeout(() => finish(), Math.max(0, minMs - (performance.now() - start))));
    });

    // Any click or key press skips the animation.
    const skip = () => finish(true);
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, [ok]);

  if (phase === "done") return null;
  const out = phase === "out";

  return (
    <div
      className={cn("vinds-loader fixed inset-0 z-[90]", out && "pointer-events-none")}
      role="status"
      aria-label="Loading"
    >
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-ink"
        animate={{ y: out ? "-100%" : "0%" }}
        transition={{ duration: 1.1, ease: EASE }}
        onAnimationComplete={() => {
          if (out) setPhase("done");
        }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-ink"
        animate={{ y: out ? "100%" : "0%" }}
        transition={{ duration: 1.1, ease: EASE }}
      />
      <motion.div
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6"
        animate={{ opacity: out ? 0 : 1, scale: out ? 1.06 : 1 }}
        transition={{ duration: 0.6 }}
      >
        <OutlineWord progress={count} className="text-[clamp(4.5rem,18vw,16rem)]" />
        <div
          className="mt-14 w-[min(70vw,28rem)] transition-opacity duration-700"
          style={{ opacity: count > 0 ? 1 : 0 }}
        >
          <div className="relative h-px bg-ivory/15">
            <span className="absolute inset-y-0 left-0 bg-ivory/70" style={{ width: `${count}%` }} />
          </div>
          <div className="label mt-4 flex justify-between text-ivory/50">
            <span>Vinds Tea International</span>
            <span className="tabular-nums">{String(count).padStart(3, "0")}</span>
          </div>
        </div>
        <p
          className="label absolute bottom-8 text-ivory/40 transition-opacity duration-700"
          style={{ opacity: count > 0 ? 1 : 0 }}
        >
          Click anywhere to skip
        </p>
      </motion.div>
    </div>
  );
}