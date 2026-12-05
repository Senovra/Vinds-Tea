"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionOk } from "@/hooks/useMotionOk";

// Moves its content at its own pace relative to the scroll.
export function Drift({
  children,
  speed = 50,
  className,
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ok = useMotionOk();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return (
    <motion.div ref={ref} style={ok ? { y } : undefined} className={className}>
      {children}
    </motion.div>
  );
}