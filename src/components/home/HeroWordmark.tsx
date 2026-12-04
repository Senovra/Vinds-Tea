"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionOk } from "@/hooks/useMotionOk";

export function HeroWordmark() {
  const ok = useMotionOk();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 180]);
  const opacity = useTransform(scrollY, [0, 650], [1, 0]);
  return (
    <motion.p
      aria-hidden="true"
      style={ok ? { y, opacity } : undefined}
      className="pointer-events-none absolute inset-x-0 bottom-[-4vw] select-none bg-gradient-to-b from-ivory/90 to-ivory/0 bg-clip-text text-center font-display text-[34vw] leading-[0.75] tracking-tight text-transparent"
    >
      vinds
    </motion.p>
  );
}