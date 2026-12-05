"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { ArrowIcon, ArrowLink } from "@/components/ui/ArrowLink";
import { useMotionOk } from "@/hooks/useMotionOk";
import { cn } from "@/lib/utils";

type Item = { n: string; title: string; text: string; slot: string };

export function IndexList({ items }: { items: readonly Item[] }) {
  const ok = useMotionOk();
  const [active, setActive] = useState(0);

  return (
    <div className="border-t border-ivory/15">
      {items.map((it, i) => {
        const open = i === active;
        const flip = i % 2 === 1;
        return (
          <div key={it.n} className="border-b border-ivory/15" onMouseEnter={() => setActive(i)}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`index-${i}`}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left md:py-9"
            >
              <span className="flex min-w-0 items-baseline gap-6 md:gap-14">
                <span className="label text-gold">{it.n}</span>
                <span
                  className={cn(
                    "font-display text-[clamp(2.25rem,8.5vw,9rem)] leading-[0.9] tracking-[-0.045em] transition-all duration-700",
                    open ? "translate-x-0 text-ivory" : "text-ivory/30 md:-translate-x-2"
                  )}
                >
                  {it.title}
                </span>
              </span>
              <span
                className={cn(
                  "grid h-12 w-12 shrink-0 place-items-center rounded-full border transition-all duration-500 md:h-16 md:w-16",
                  open ? "rotate-45 border-leaf bg-leaf text-ink" : "border-ivory/30 text-ivory"
                )}
              >
                <ArrowIcon />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={`index-${i}`}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: ok ? 0.8 : 0.01, ease: [0.76, 0, 0.24, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-8 pb-12 md:grid-cols-12 md:pb-16">
                    <motion.div
                      initial={ok ? { clipPath: flip ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" } : undefined}
                      animate={{ clipPath: "inset(0 0% 0 0%)" }}
                      transition={{ duration: 1, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
                      className={cn(
                        "md:col-span-6",
                        flip ? "md:col-start-6" : "md:col-start-2"
                      )}
                    >
                      <CloudinaryImage slot={it.slot} sizes="(min-width: 768px) 50vw, 100vw" />
                    </motion.div>
                    <div
                      className={cn(
                        "flex flex-col justify-end gap-8 md:col-span-3",
                        flip ? "md:col-start-2 md:row-start-1" : "md:col-start-9"
                      )}
                    >
                      <p className="max-w-xs text-lg leading-relaxed text-ivory/75">{it.text}</p>
                      <ArrowLink href="/contact">Enquire</ArrowLink>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}