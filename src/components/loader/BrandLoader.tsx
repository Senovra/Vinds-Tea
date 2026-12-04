"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { useMotionOk } from "@/hooks/useMotionOk";

export function BrandLoader() {
  const ok = useMotionOk();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const fonts = document.fonts?.ready ?? Promise.resolve();
    const minWait = new Promise((r) => setTimeout(r, ok ? 2000 : 900));
    const maxWait = new Promise((r) => setTimeout(r, 3500));
    let cancelled = false;
    Promise.race([Promise.all([fonts, minWait]), maxWait]).then(() => {
      if (cancelled) return;
      setVisible(false);
      document.body.style.overflow = "";
      document.documentElement.dataset.loaded = "1";
      window.dispatchEvent(new Event("vinds:loaded"));
    });
    return () => {
      cancelled = true;
      document.body.style.overflow = "";
    };
  }, [ok]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          role="status"
          aria-label="Loading"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-forest text-ivory"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Logo className="h-44 w-44 rounded-3xl shadow-2xl md:h-56 md:w-56" />
          </motion.div>
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: 240 }}
            transition={{ duration: ok ? 1.6 : 0.6, delay: 0.3, ease: "easeInOut" }}
            className="mt-10 block h-px bg-gold"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-5 text-xs uppercase tracking-[0.5em] text-gold"
          >
            Sri Lanka
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}