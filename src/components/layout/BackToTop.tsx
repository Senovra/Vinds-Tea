"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowIcon } from "@/components/ui/ArrowLink";
import { useMotionOk } from "@/hooks/useMotionOk";

export function BackToTop() {
  const ok = useMotionOk();
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: ok ? "smooth" : "auto" })}
      className="group label inline-flex items-center gap-4 text-ivory"
    >
      <span>Back to top</span>
      <span className="relative grid h-14 w-14 place-items-center">
        <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="28" cy="28" r="26" fill="none" stroke="currentColor" strokeOpacity="0.2" />
          <motion.circle cx="28" cy="28" r="26" fill="none" stroke="currentColor" className="text-gold" strokeWidth="1.5" style={{ pathLength }} />
        </svg>
        <ArrowIcon className="-rotate-45 transition-transform duration-500 group-hover:-translate-y-1" />
      </span>
    </button>
  );
}