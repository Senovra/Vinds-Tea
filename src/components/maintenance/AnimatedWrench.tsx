"use client";

import { motion } from "framer-motion";
import { useMotionOk } from "@/hooks/useMotionOk";

export function AnimatedWrench() {
  const ok = useMotionOk();
  return (
    <div className="relative mx-auto my-8 grid h-24 w-24 place-items-center" aria-hidden="true">
      <motion.span
        className="absolute inset-0 rounded-full border border-dashed border-gold/40"
        animate={ok ? { rotate: 360 } : undefined}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
      <span className="absolute inset-3 rounded-full border border-gold/20" />
      <motion.svg
        className="text-gold"
        width="38"
        height="38"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ originX: 0.7, originY: 0.3 }}
        animate={ok ? { rotate: [-18, 18, -18] } : undefined}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.path
          d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
          initial={ok ? { pathLength: 0 } : undefined}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: "easeInOut", delay: 0.6 }}
        />
      </motion.svg>
    </div>
  );
}