"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Logo } from "@/components/ui/Logo";
import { buildPages, type Page } from "@/lib/story-pages";
import { story, type Chapter } from "@/content/story";
import { useMotionOk } from "@/hooks/useMotionOk";
import { cn } from "@/lib/utils";
import { Blk, FactItem, pad, typo } from "./StoryParts";

const FLIP = 0.45; // share of each leaf's scroll window spent turning (the rest is reading time)
const VH_PER_LEAF = 65; // scroll distance per page turn
const ease = (f: number) => (f < 0.5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2);

function Shell({
  side,
  dark,
  num,
  children,
}: {
  side: "left" | "right";
  dark: boolean;
  num: number;
  children: React.ReactNode;
}) {
  return (
    <div
      data-tone={dark ? "dark" : "light"}
      className={cn(
        "relative h-full w-full overflow-hidden",
        dark
          ? "bg-ink text-ivory"
          : side === "right"
            ? "bg-[linear-gradient(90deg,#e6e4d6,#f7f8f2_8%)] text-ink"
            : "bg-[linear-gradient(270deg,#e6e4d6,#f7f8f2_8%)] text-ink"
      )}
    >
      {dark && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_85%_8%,rgb(255_255_255/0.09),transparent_55%)]"
        />
      )}
      {children}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 w-12 from-black/25 to-transparent",
          side === "right" ? "left-0 bg-gradient-to-r" : "right-0 bg-gradient-to-l"
        )}
      />
      <span className={cn("label absolute bottom-[4%] opacity-50", side === "right" ? "right-[7%]" : "left-[7%]")}>
        {pad(num)}
      </span>
    </div>
  );
}

function TitlePage({ n }: { n: number }) {
  return (
    <div className="relative flex h-full flex-col justify-between p-[8%]">
      <p className="label text-gold">A story in {n} chapters</p>
      <div>
        <h2 className="font-display text-[clamp(2.2rem,6.4vh,4.4rem)] leading-[0.98] tracking-[-0.04em]">
          From <span className="font-serif italic text-lime">Adversity</span> to{" "}
          <span className="font-serif italic text-lime">Excellence</span>
        </h2>
        <p className="mt-5 max-w-xs text-[clamp(0.85rem,1.8vh,1rem)] leading-relaxed text-ivory/80">
          {story.subtitle}
        </p>
      </div>
      <div>
        <p className="max-w-xs text-xs leading-relaxed text-ivory/55">{typo(story.tagline)}</p>
        <p className="label mt-6 flex items-center gap-3 text-gold">
          <span>Scroll to turn the page</span>
          <span aria-hidden="true">→</span>
        </p>
      </div>
    </div>
  );
}

function ArtPage({ ch, i, active }: { ch: Chapter; i: number; active: boolean }) {
  const facts = ch.facts?.length;
  return (
    <div className="relative flex h-full flex-col justify-between p-[7%] pb-[9%]">
      <p className="label text-gold">Chapter {pad(i + 1)}</p>
      <div>
        <p
          aria-hidden="true"
          className={cn(
            "outline-text font-display leading-[0.8] text-ivory/45",
            facts ? "text-[clamp(3rem,9vh,6rem)]" : "text-[clamp(5rem,18vh,11rem)]"
          )}
        >
          {pad(i + 1)}
        </p>
        <h3 className="mt-4 font-display text-[clamp(1.5rem,3.5vh,2.5rem)] leading-[1.03] tracking-[-0.03em]">
          {typo(ch.title)}
        </h3>
        {ch.kicker && (
          <p className="mt-4 font-serif text-[clamp(0.85rem,1.9vh,1.15rem)] italic leading-snug text-ivory/80">
            “{typo(ch.kicker)}”
          </p>
        )}
      </div>
      {ch.facts && (
        <div className="grid gap-3">
          {ch.facts.map((f) => (
            <FactItem key={f.label} f={f} active={active} />
          ))}
        </div>
      )}
    </div>
  );
}

function TextPage({ ch, i, page }: { ch: Chapter; i: number; page: Extract<Page, { kind: "text" }> }) {
  return (
    <div className="flex h-full flex-col px-[9%] pb-[9%] pt-[7%]">
      <p className="label truncate text-gold">
        {pad(i + 1)} · {typo(ch.title)}
      </p>
      <div className="mt-[5%] space-y-[1.1em] text-[clamp(0.76rem,1.8vh,0.98rem)] leading-[1.7] text-ink/85">
        {page.blocks.map((b, k) => (
          <Blk key={k} b={b} drop={page.first && k === 0} />
        ))}
      </div>
    </div>
  );
}

function PageContent({ page, chapters, active }: { page: Page; chapters: Chapter[]; active: boolean }) {
  switch (page.kind) {
    case "title":
      return <TitlePage n={chapters.length} />;
    case "art":
      return <ArtPage ch={chapters[page.ci]} i={page.ci} active={active} />;
    case "text":
      return <TextPage ch={chapters[page.ci]} i={page.ci} page={page} />;
    case "end":
      return (
        <div className="flex h-full flex-col justify-between p-[8%]">
          <p className="label text-gold">The end, for now</p>
          <div>
            <p className="font-display text-[clamp(2rem,5.4vh,3.6rem)] leading-none tracking-[-0.03em]">
              The story <span className="font-serif italic text-lime">continues</span>.
            </p>
            <p className="mt-5 max-w-xs text-xs leading-relaxed text-ivory/60">
              Figures are approximate and were supplied by the company.
            </p>
          </div>
          <span />
        </div>
      );
    default:
      return (
        <div className="grid h-full place-items-center">
          <Logo className="h-20 w-20 opacity-90" />
        </div>
      );
  }
}

function Leaf({
  k,
  L,
  progress,
  front,
  back,
}: {
  k: number;
  L: number;
  progress: MotionValue<number>;
  front: React.ReactNode;
  back: React.ReactNode;
}) {
  const rot = useTransform(progress, (v) => {
    const f = Math.min(1, Math.max(0, (v * L - k) / FLIP));
    return -180 * ease(f);
  });
  const z = useTransform(rot, (r) => (r <= -179.5 ? k + 1 : r >= -0.5 ? L + 1 - k : 100));
  const shade = useTransform(rot, (r) => Math.sin((Math.abs(r) * Math.PI) / 180) * 0.4);
  const face = "absolute inset-0 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";
  return (
    <motion.div
      className="absolute right-0 top-0 h-full w-1/2"
      style={{ rotateY: rot, zIndex: z, transformOrigin: "left center", transformStyle: "preserve-3d" }}
    >
      <div className={face}>
        {front}
        <motion.div style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-black" />
      </div>
      {back && (
        <div className={cn(face, "[transform:rotateY(180deg)]")}>
          {back}
          <motion.div style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-black" />
        </div>
      )}
    </motion.div>
  );
}

export function StoryBook({ chapters }: { chapters: Chapter[] }) {
  const ok = useMotionOk();
  const pages = useMemo(() => buildPages(chapters, 105), [chapters]);
  const L = Math.max(1, (pages.length - 2) / 2);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [spread, setSpread] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setSpread(Math.max(0, Math.min(L, Math.floor(v * L + (1 - FLIP)))))
  );

  const leftIdx = 2 * spread;
  const rightIdx = 2 * spread + 1;
  const cur = pages[rightIdx] ?? pages[leftIdx];
  const curCh = cur && "ci" in cur ? cur.ci : chapters.length - 1;
  const isDark = (p: Page) => p.kind !== "text";
  const act = (i: number) => i === leftIdx || i === rightIdx;

  const jump = (ci: number) => {
    const pi = pages.findIndex((p) => p.kind === "art" && p.ci === ci);
    const el = ref.current;
    if (pi < 0 || !el) return;
    const s = Math.floor(pi / 2);
    const p = s === 0 ? 0 : Math.min(1, (s - 0.25) / L);
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + p * range, behavior: ok ? "smooth" : "auto" });
  };

  const leaves = Array.from({ length: L + 1 }, (_, k) => {
    const fi = 2 * k + 1;
    const bi = 2 * k + 2;
    const fp = pages[fi];
    const bp = pages[bi];
    return (
      <Leaf
        key={k}
        k={k}
        L={L}
        progress={scrollYProgress}
        front={
          <Shell side="right" dark={isDark(fp)} num={fi + 1}>
            <PageContent page={fp} chapters={chapters} active={act(fi)} />
          </Shell>
        }
        back={
          bp ? (
            <Shell side="left" dark={isDark(bp)} num={bi + 1}>
              <PageContent page={bp} chapters={chapters} active={act(bi)} />
            </Shell>
          ) : null
        }
      />
    );
  });

  return (
    <>
      <section
        ref={ref}
        data-tone="dark"
        aria-label={story.title}
        className="relative bg-ink text-ivory"
        style={{ height: `${L * VH_PER_LEAF + 100}vh` }}
      >
        {/* Full text for screen readers and search engines; the book itself is visual */}
        <div className="sr-only">
          <h2>{story.title}</h2>
          {chapters.map((ch) => (
            <div key={ch.id}>
              <h3>{ch.title}</h3>
              {ch.blocks.map((b, i) =>
                typeof b === "string" ? (
                  <p key={i}>{b}</p>
                ) : (
                  <div key={i}>
                    {b.sub && <p>{b.sub}</p>}
                    <ul>
                      {b.list.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                )
              )}
            </div>
          ))}
        </div>

        <div className="sticky top-0 flex h-screen flex-col items-center justify-center gap-5 overflow-hidden bg-[radial-gradient(circle_at_50%_30%,rgb(255_255_255/0.07),transparent_60%)] pt-20">
          <div
            aria-hidden="true"
            className="relative h-[min(70vh,680px)] w-[min(94vw,1180px)] shadow-[0_50px_90px_-40px_rgba(0,0,0,0.7)]"
            style={{ perspective: 2600 }}
          >
            <div className="absolute left-0 top-0 h-full w-1/2">
              <Shell side="left" dark num={1}>
                <PageContent page={pages[0]} chapters={chapters} active={act(0)} />
              </Shell>
            </div>
            {leaves}
            <div className="pointer-events-none absolute left-1/2 top-0 z-[300] h-full w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/25 to-transparent" />
          </div>

          <nav aria-label="Story chapters" className="flex flex-wrap items-center justify-center gap-1.5 px-4">
            {chapters.map((ch, i) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => jump(i)}
                aria-label={`Go to chapter ${i + 1}: ${ch.title}`}
                aria-current={curCh === i}
                className={cn(
                  "label grid h-8 min-w-8 place-items-center border px-2 transition-colors duration-300",
                  curCh === i ? "border-lime bg-lime text-ink" : "border-ivory/25 text-ivory/70 hover:border-ivory hover:text-ivory"
                )}
              >
                {pad(i + 1)}
              </button>
            ))}
            <span className="mx-3 hidden h-4 w-px bg-ivory/20 md:block" />
            <ArrowLink href="#after-story" className="hidden md:inline-flex">
              Skip story
            </ArrowLink>
          </nav>
        </div>
      </section>
    </>
  );
}