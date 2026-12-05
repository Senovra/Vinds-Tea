"use client";

import { motion } from "framer-motion";
import { maintenance } from "@/content/maintenance";
import { site } from "@/content/site";
import { OutlineWord } from "@/components/ui/OutlineWord";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { useMotionOk } from "@/hooks/useMotionOk";

export function MaintenanceScreen() {
  const ok = useMotionOk();
  return (
    <main
      data-tone="dark"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-5 py-20 text-ivory"
    >
      <motion.div
        aria-hidden="true"
        className="absolute -left-[10%] -top-[10%] h-[60vmax] w-[60vmax] rounded-full bg-leaf/30 blur-[120px]"
        animate={ok ? { x: [0, 90, 0], y: [0, 60, 0] } : undefined}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -bottom-[15%] -right-[10%] h-[50vmax] w-[50vmax] rounded-full bg-gold/20 blur-[120px]"
        animate={ok ? { x: [0, -70, 0], y: [0, -50, 0] } : undefined}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <div aria-hidden="true" className="grain absolute inset-0 opacity-[0.05]" />

      <motion.section
        initial={ok ? { opacity: 0, y: 40, clipPath: "inset(0 0 100% 0)" } : undefined}
        animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        className="glass-card relative w-full max-w-3xl rounded-[2rem] p-8 text-center md:p-16"
      >
        <OutlineWord className="text-[clamp(3.5rem,13vw,8rem)]" />
        <div className="mx-auto my-8 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <SplitHeading
          as="h1"
          text={maintenance.title}
          emClassName="font-serif italic text-lime"
          className="font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.05] tracking-[-0.02em]"
        />
        <p className="mx-auto mt-6 max-w-md text-ivory/75">{maintenance.message}</p>
        {maintenance.expectedBack && (
          <p className="label mt-6 text-gold">{maintenance.expectedBack}</p>
        )}
        <a
          href={`mailto:${site.email}`}
          className="label mt-10 inline-flex border-b border-ivory/40 pb-2 transition-colors hover:border-lime hover:text-lime"
        >
          {site.email}
        </a>
      </motion.section>
    </main>
  );
}