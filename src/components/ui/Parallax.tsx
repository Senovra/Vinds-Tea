"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionOk } from "@/hooks/useMotionOk";
import { cn } from "@/lib/utils";

export function Parallax({
  children,
  className,
  offset = 70,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}) {
  const ok = useMotionOk();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div style={ok ? { y } : undefined} className="absolute inset-[-12%]">
        {children}
      </motion.div>
    </div>
  );
}