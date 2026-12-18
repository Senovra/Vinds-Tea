"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { ScrubText } from "@/components/ui/ScrubText";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { story, type Chapter } from "@/content/story";
import { useMotionOk } from "@/hooks/useMotionOk";
import { cn } from "@/lib/utils";
import { Blk, InViewFacts, pad, typo } from "./StoryParts";

function ChapterCard({
  ch,
  i,
  total,
  open,
  onToggle,
  onEnter,
}: {
  ch: Chapter;
  i: number;
  total: number;
  open: boolean;
  onToggle: () => void;
  onEnter: () => void;
}) {
  const ok = useMotionOk();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const numY = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const numScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 1.12]);

  return (
    <motion.article
      ref={ref}
      id={ch.id}
      onViewportEnter={onEnter}
      viewport={{ margin: "-40% 0px -40% 0px" }}
    >
      <div data-tone="dark" className="relative overflow-hidden bg-ink px-5 pb-14 pt-16 text-ivory md:px-10">
        <motion.p
          aria-hidden="true"
          style={ok ? { y: numY, scale: numScale } : undefined}
          className="outline-text pointer-events-none absolute -right-4 top-4 font-display text-[clamp(9rem,46vw,20rem)] leading-[0.8] text-ivory/25"
        >
          {pad(i + 1)}
        </motion.p>
        <div className="relative mx-auto max-w-2xl">
          <p className="label text-gold">
            Chapter {pad(i + 1)} / {pad(total)}
          </p>
          <SplitHeading
            as="h3"
            text={typo(ch.title)}
            className="mt-4 font-display text-[clamp(1.9rem,8vw,3.5rem)] leading-[1.02] tracking-[-0.03em]"
          />
          {ch.kicker && (
            <ScrubText
              text={`“${typo(ch.kicker)}”`}
              className="mt-6 font-serif text-[1.35rem] italic leading-snug"
            />
          )}
          {ch.facts && <InViewFacts facts={ch.facts} />}
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`${ch.id}-text`}
            onClick={onToggle}
            className="group label mt-9 inline-flex items-center gap-4"
          >
            <span className="relative grid h-11 w-11 place-items-center rounded-full border border-ivory/40 transition-colors duration-300 group-hover:bg-ivory group-hover:text-ink">
              <span className="h-px w-4 bg-current" />
              <span
                className={cn(
                  "absolute h-4 w-px bg-current transition-transform duration-500",
                  open && "rotate-90 opacity-0"
                )}
              />
            </span>
            <span>{open ? "Close chapter" : "Read this chapter"}</span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${ch.id}-text`}
            key="text"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: ok ? 0.8 : 0.01, ease: [0.76, 0, 0.24, 1] }}
            className="overflow-hidden"
          >
            <div data-tone="light" className="bg-ivory px-5 py-12 text-ink md:px-10">
              <div className="mx-auto max-w-2xl space-y-5 text-[1.0625rem] leading-[1.8] text-ink/85">
                {ch.blocks.map((b, k) => (
                  <motion.div
                    key={k}
                    initial={ok ? { opacity: 0, y: 18 } : undefined}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + k * 0.12, duration: 0.6 }}
                  >
                    <Blk b={b} drop={k === 0} />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export function StoryScroll({ chapters }: { chapters: Chapter[] }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [cur, setCur] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { margin: "-35% 0px -35% 0px" });
  const allOpen = chapters.every((c) => open[c.id]);
  const toggleAll = () =>
    setOpen(allOpen ? {} : Object.fromEntries(chapters.map((c) => [c.id, true])));

  return (
    <div id="story" ref={wrap}>
      <section data-tone="dark" className="bg-ink px-5 pb-16 pt-24 text-ivory md:px-10">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <p className="label text-gold">A story in {chapters.length} chapters</p>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,10vw,5rem)] leading-[0.98] tracking-[-0.04em]">
              From <span className="font-serif italic text-lime">Adversity</span> to{" "}
              <span className="font-serif italic text-lime">Excellence</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ivory/80">{story.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-ivory/55">{typo(story.tagline)}</p>
            <button
              type="button"
              onClick={toggleAll}
              className="label mt-8 border border-ivory/30 px-5 py-3 transition-colors hover:bg-ivory hover:text-ink"
            >
              {allOpen ? "Collapse all chapters" : "Expand all chapters"}
            </button>
          </Reveal>
        </div>
      </section>

      {chapters.map((ch, i) => (
        <ChapterCard
          key={ch.id}
          ch={ch}
          i={i}
          total={chapters.length}
          open={!!open[ch.id]}
          onToggle={() => setOpen((o) => ({ ...o, [ch.id]: !o[ch.id] }))}
          onEnter={() => setCur(i)}
        />
      ))}

      <section data-tone="dark" className="bg-ink px-5 py-14 text-center text-ivory">
        <p className="label text-gold">The story continues</p>
        <p className="mt-4 text-xs text-ivory/55">Figures are approximate and were supplied by the company.</p>
      </section>

      {inView && (
        <div className="fixed bottom-4 left-4 z-40 flex items-center gap-3 border border-ivory/20 bg-ink/85 px-4 py-2 text-ivory backdrop-blur-xl">
          <span className="label tabular-nums">
            {pad(cur + 1)} / {pad(chapters.length)}
          </span>
          <span className="h-px w-16 bg-ivory/20">
            <span
              className="block h-px bg-lime transition-all duration-500"
              style={{ width: `${((cur + 1) / chapters.length) * 100}%` }}
            />
          </span>
        </div>
      )}
    </div>
  );
}