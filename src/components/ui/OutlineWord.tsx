"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

// Gold-outlined letters that fill like water: a smooth rising level with a moving wave.
// With `progress` (0-100) the level follows loading. Without it, it rises and falls on a loop.
export function OutlineWord({
  text = "VINDS",
  progress,
  className,
}: {
  text?: string;
  progress?: number;
  className?: string;
}) {
  const letters = text.split("");
  const n = letters.length;
  const fills = useRef<(HTMLSpanElement | null)[]>([]);
  const target = useRef(progress ?? 0);
  target.current = progress ?? target.current;
  const auto = progress === undefined;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    let shown = 0;
    let raf = 0;

    const tick = (now: number) => {
      const t = (now - t0) / 1000;
      const goal = auto ? 50 - 50 * Math.cos(t * 0.7) : target.current;
      shown += (goal - shown) * (auto ? 1 : 0.1);
      const d = reduce && auto ? 100 : shown;
      const amp = 4.5 * Math.min(1, d / 6) * Math.min(1, (100 - d) / 8);
      const base = 94 - d * 0.9;

      fills.current.forEach((el, i) => {
        if (!el) return;
        const pts = ["0% 100%"];
        for (let s = 0; s <= 12; s++) {
          const fx = s / 12;
          const y = base + amp * Math.sin(((i + fx) / n) * 16 + t * 3);
          pts.push(`${(fx * 100).toFixed(1)}% ${y.toFixed(2)}%`);
        }
        pts.push("100% 100%");
        el.style.clipPath = `polygon(${pts.join(",")})`;
      });
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [auto, n]);

  return (
    <span aria-hidden="true" className={cn("inline-flex select-none font-serif leading-[0.9]", className)}>
      {letters.map((ch, i) => (
        <span
          key={i}
          className="animate-letterin relative mx-[0.07em] inline-block"
          style={{ animationDelay: `${i * 0.18}s` }}
        >
          <span className="outline-text block text-gold/90">{ch}</span>
          <span
            ref={(el) => {
              fills.current[i] = el;
            }}
            className="absolute inset-0 block bg-gradient-to-b from-ivory via-[#f1e9d2] to-[#e2cf9c] bg-clip-text text-transparent"
            style={{ clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" }}
          >
            {ch}
          </span>
        </span>
      ))}
    </span>
  );
}