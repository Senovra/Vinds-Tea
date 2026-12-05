"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { useMotionOk } from "@/hooks/useMotionOk";
import { cn } from "@/lib/utils";

const shapes = {
  up: (v: number) => `inset(${(1 - v) * 100}% 0 0 0)`,
  left: (v: number) => `inset(0 ${(1 - v) * 100}% 0 0)`,
  right: (v: number) => `inset(0 0 0 ${(1 - v) * 100}%)`,
  circle: (v: number) => `circle(${v * 75}% at 50% 50%)`,
  diagonal: (v: number) =>
    `polygon(0% 0%, ${v * 140}% 0%, ${v * 140 - 40}% 100%, 0% 100%)`,
};

export function MaskReveal({
  slot,
  variant = "up",
  ratio = "4/5",
  sizes = "50vw",
  className,
}: {
  slot: string;
  variant?: keyof typeof shapes;
  ratio?: string;
  sizes?: string;
  className?: string;
}) {
  const ok = useMotionOk();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "start 0.4"] });
  const clipPath = useTransform(scrollYProgress, (v) => shapes[variant](1 - Math.pow(1 - v, 3)));
  const scale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);

  return (
    <div ref={ref} className={cn("relative", className)} style={{ aspectRatio: ratio }}>
      <motion.div className="absolute inset-0 overflow-hidden" style={ok ? { clipPath } : undefined}>
        <motion.div className="absolute inset-0" style={ok ? { scale } : undefined}>
          <CloudinaryImage slot={slot} fill sizes={sizes} />
        </motion.div>
      </motion.div>
    </div>
  );
}