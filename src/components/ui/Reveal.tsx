"use client";

import { motion } from "framer-motion";
import { useMotionOk } from "@/hooks/useMotionOk";
import { useLoaderDone } from "@/hooks/useLoaderDone";

export function Reveal({
  children,
  delay = 0,
  className,
  afterLoader = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  afterLoader?: boolean;
}) {
  const ok = useMotionOk();
  const loaded = useLoaderDone();
  if (!ok) return <div className={className}>{children}</div>;

  if (afterLoader) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 30 }}
        animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    );
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}