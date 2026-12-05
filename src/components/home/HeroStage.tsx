"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { HeroVideo } from "@/components/media/HeroVideo";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollCue } from "@/components/ui/ScrollCue";
import { ScrubText } from "@/components/ui/ScrubText";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { useMotionOk } from "@/hooks/useMotionOk";
import { useLoaderDone } from "@/hooks/useLoaderDone";
import { home } from "@/content/home";

export function HeroStage() {
  const ok = useMotionOk();
  const loaded = useLoaderDone();
  const ref = useRef<HTMLElement>(null);
  const [wide, setWide] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const clip = useTransform(p, (v) => {
    const t = Math.min(1, v / 0.55);
    const e = 1 - Math.pow(1 - t, 3);
    return wide
      ? `inset(${12 * e}% ${4 * e}% ${34 * e}% ${48 * e}%)`
      : `inset(${9 * e}% ${6 * e}% ${50 * e}% ${6 * e}%)`;
  });
  const headOpacity = useTransform(p, [0, 0.26], [1, 0]);
  const headY = useTransform(p, [0, 0.26], [0, -70]);
  const statementOpacity = useTransform(p, [0.36, 0.5], [0, 1]);

  return (
    <section
      ref={ref}
      data-tone="dark"
      className="relative bg-ink text-ivory"
      style={{ height: ok ? "240vh" : "100svh" }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Statement, revealed beside the shrinking frame */}
        <motion.div
          style={ok ? { opacity: statementOpacity } : { opacity: 0 }}
          className="absolute inset-0 flex items-end px-5 pb-[10vh] md:items-center md:px-10 md:pb-0"
        >
          <div className="md:max-w-[40%]">
            <p className="label text-gold">Vinds Tea International</p>
            <ScrubText
              progress={p}
              range={[0.4, 0.72]}
              text={home.statement}
              className="mt-6 font-display text-[clamp(1.6rem,3.4vw,3.25rem)] leading-[1.1] tracking-[-0.02em]"
            />
          </div>
        </motion.div>

        {/* Video frame: opens from a slit, then shrinks with scroll */}
        <motion.div
          className="absolute inset-0"
          initial={ok ? { clipPath: "inset(0% 49.5% 0% 49.5%)" } : undefined}
          animate={ok ? { clipPath: loaded ? "inset(0% 0% 0% 0%)" : "inset(0% 49.5% 0% 49.5%)" } : undefined}
          transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
        >
          <motion.div className="absolute inset-0" style={ok ? { clipPath: clip } : undefined}>
            <CloudinaryImage slot="home/hero-poster" fill priority sizes="100vw" />
            <HeroVideo />
            <div className="absolute inset-0 bg-gradient-to-t from-shade/85 via-shade/10 to-shade/55" />
          </motion.div>
        </motion.div>

        {/* Headline layer */}
        <motion.div
          style={ok ? { opacity: headOpacity, y: headY } : undefined}
          className="absolute inset-0 flex flex-col justify-between px-5 pb-12 pt-28 md:px-10 md:pb-16 md:pt-32"
        >
          <Reveal afterLoader delay={0.2} className="flex items-start justify-between">
            <p className="label">{home.hero.labels.join("  ·  ")}</p>
            <p className="label hidden md:block">{home.hero.place}</p>
          </Reveal>
          <div>
            <SplitHeading
              as="h1"
              afterLoader
              delay={0.3}
              text={home.hero.headline}
              emClassName="font-serif italic text-lime"
              className="max-w-6xl font-display text-[clamp(3rem,9.5vw,9.5rem)] leading-[0.92] tracking-[-0.04em]"
            />
            <Reveal afterLoader delay={1} className="mt-10 flex items-end justify-between gap-8">
              <Button href="/contact" variant="secondary">
                Make an enquiry
              </Button>
              <ScrollCue className="hidden md:flex" />
            </Reveal>
          </div>
        </motion.div>
      </div>
    </section>
  );
}