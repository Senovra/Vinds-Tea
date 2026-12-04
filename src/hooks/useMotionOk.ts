"use client";

import { useReducedMotion } from "framer-motion";
import { env } from "@/lib/env";

// true when animation is allowed (preview override or no reduced-motion preference)
export function useMotionOk() {
  const reduce = useReducedMotion();
  return env.forceMotion || !reduce;
}