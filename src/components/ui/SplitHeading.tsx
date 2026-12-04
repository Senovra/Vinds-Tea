"use client";

import { motion } from "framer-motion";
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
  emClassName = "italic text-gold",
  delay = 0,
  afterLoader = false,
}: Props) {
  const ok = useMotionOk();
  const loaded = useLoaderDone();

  return (
    <Tag className={className} aria-label={text.replace(/\*/g, "")}>
      {text.split(" ").map((w, i) => {
        const m = w.match(/^\*(.+?)\*([.,;:!?]*)$/);
        const label = m ? m[1] + m[2] : w;
        const cls = cn("inline-block", m && emClassName);

        if (!ok) {
          return (
            <span key={i} aria-hidden="true">
              <span className={cls}>{label}</span>{" "}
            </span>
          );
        }
        return (
          <span key={i} aria-hidden="true">
            <span className="inline-block overflow-hidden pb-[0.14em] align-bottom">
              <motion.span
                className={cls}
                initial={{ y: "115%" }}
                animate={afterLoader ? { y: loaded ? "0%" : "115%" } : undefined}
                whileInView={afterLoader ? undefined : { y: "0%" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                {label}
              </motion.span>
            </span>{" "}
          </span>
        );
      })}
    </Tag>
  );
}