"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useMotionOk } from "@/hooks/useMotionOk";

function Word({
  w, i, n, progress, range,
}: {
  w: string; i: number; n: number; progress: MotionValue<number>; range: [number, number];
}) {
  const span = range[1] - range[0];
  const a = range[0] + span * (i / n) * 0.75;
  const opacity = useTransform(progress, [a, a + span * 0.25], [0.14, 1]);
  return (
    <motion.span aria-hidden="true" style={{ opacity }} className="mr-[0.25em] inline-block">
      {w}
    </motion.span>
  );
}

export function ScrubText({
  text,
  className,
  progress,
  range = [0, 1],
}: {
  text: string;
  className?: string;
  progress?: MotionValue<number>;
  range?: [number, number];
}) {
  const ok = useMotionOk();
  const ref = useRef<HTMLParagraphElement>(null);
  const own = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] }).scrollYProgress;
  const prog = progress ?? own;
  const words = text.split(" ");
  if (!ok) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <Word key={i} w={w} i={i} n={words.length} progress={prog} range={range} />
      ))}
    </p>
  );
}