"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useMotionOk } from "@/hooks/useMotionOk";
import { useLoaderDone } from "@/hooks/useLoaderDone";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  emClassName?: string;
  delay?: number;
  afterLoader?: boolean;
};

export function SplitHeading({
  text,
  as: Tag = "h2",
  className,
  emClassName = "font-serif italic text-gold",
  delay = 0,
  afterLoader = false,
}: Props) {
  const ok = useMotionOk();
  const loaded = useLoaderDone();
  const ref = useRef<HTMLHeadingElement>(null);
  // Watch the heading itself (never a clipped word), so every word always reveals.
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const show = afterLoader ? loaded : inView;

  let em = false;
  const words = text.split(" ").map((raw) => {
    let w = raw;
    if (w.startsWith("*")) {
      em = true;
      w = w.slice(1);
    }
    const isEm = em;
    if (w.replace(/[.,;:!?]+$/, "").endsWith("*")) {
      w = w.replace("*", "");
      em = false;
    }
    return { w, isEm };
  });

  return (
    <Tag ref={ref} className={className} aria-label={text.replace(/\*/g, "")}>
      {words.map(({ w, isEm }, i) => {
        const cls = cn("inline-block", isEm && emClassName);
        if (!ok) {
          return (
            <span key={i} aria-hidden="true">
              <span className={cls}>{w}</span>{" "}
            </span>
          );
        }
        return (
          <span key={i} aria-hidden="true">
            <span className="inline-block overflow-hidden pb-[0.14em] align-bottom">
              <motion.span
                className={cls}
                initial={{ y: "115%" }}
                animate={{ y: show ? "0%" : "115%" }}
                transition={{ duration: 1, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            </span>{" "}
          </span>
        );
      })}
    </Tag>
  );
}