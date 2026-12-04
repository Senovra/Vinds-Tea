"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { cn } from "@/lib/utils";

type Milestone = { year: string; title: string; body: string; slot: string };

export function Timeline({ milestones }: { milestones: Milestone[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.getAttribute("data-i")));
        }),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const jump = (i: number) =>
    refs.current[i]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });

  const pct = ((active + 1) / milestones.length) * 100;

  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2">
      {/* Sticky stage (desktop) */}
      <div className="sticky top-28 hidden h-[75vh] md:block">
        <div className="relative h-[60%] overflow-hidden rounded-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={{ opacity: reduce ? 1 : 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: reduce ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.4 }}
            >
              <CloudinaryImage slot={milestones[active].slot} fill sizes="50vw" />
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-6 font-display text-6xl text-forest">{milestones[active].year}</p>
        <nav aria-label="Timeline milestones" className="mt-4 flex items-center gap-3">
          {milestones.map((m, i) => (
            <button
              key={m.title}
              type="button"
              onClick={() => jump(i)}
              aria-label={`Go to milestone ${i + 1}`}
              aria-current={i === active}
              className={cn(
                "h-2.5 rounded-full transition-all",
                i === active ? "w-10 bg-leaf" : "w-2.5 bg-charcoal/25 hover:bg-charcoal/50"
              )}
            />
          ))}
        </nav>
        <div className="mt-4 h-px w-full bg-charcoal/15">
          <div
            className="h-px bg-gold transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Milestones */}
      <ol>
        {milestones.map((m, i) => (
          <li
            key={m.title}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={cn(
              "flex min-h-[60vh] flex-col justify-center border-l border-gold/50 pl-8 transition-opacity duration-500 md:min-h-[75vh]",
              i === active ? "opacity-100" : "md:opacity-40"
            )}
          >
            <div className="mb-6 md:hidden">
              <CloudinaryImage slot={m.slot} sizes="100vw" />
            </div>
            <p className="font-display text-4xl text-leaf">{m.year}</p>
            <h2 className="mt-2 font-display text-3xl text-forest">{m.title}</h2>
            <p className="mt-4 max-w-md text-charcoal/80">{m.body}</p>
            <div className="mt-4">
              <PlaceholderTag label="Date and details: client to supply" />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}