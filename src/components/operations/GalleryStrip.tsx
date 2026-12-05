"use client";

import { useRef } from "react";
import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { ArrowIcon } from "@/components/ui/ArrowLink";
import { cn } from "@/lib/utils";

export function GalleryStrip({ slots }: { slots: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const by = (d: number) =>
    ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.7, behavior: "smooth" });
  const btn =
    "grid h-12 w-12 place-items-center rounded-full border border-ivory/30 transition-colors duration-300 hover:bg-ivory hover:text-ink";

  return (
    <section data-tone="dark" className="bg-ink py-28 text-ivory md:py-44">
      <div className="mx-auto flex max-w-[1600px] items-end justify-between px-5 pb-12 md:px-10">
        <h2 className="font-display text-[clamp(2.5rem,6vw,6rem)] leading-[0.95] tracking-[-0.04em]">
          Inside the <span className="font-serif italic text-lime">factories</span>
        </h2>
        <div className="flex gap-3">
          <button type="button" aria-label="Previous" onClick={() => by(-1)} className={btn}>
            <ArrowIcon className="-rotate-[135deg]" />
          </button>
          <button type="button" aria-label="Next" onClick={() => by(1)} className={btn}>
            <ArrowIcon className="rotate-45" />
          </button>
        </div>
      </div>
      <div
        ref={ref}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 md:px-10 [scrollbar-width:none]"
      >
        {slots.map((s, i) => (
          <div key={s} className={cn("group w-[78vw] shrink-0 snap-center md:w-[34vw]", i % 2 && "md:mt-16")}>
            <div className="overflow-hidden">
              <div className="transition-transform duration-700 group-hover:scale-105">
                <CloudinaryImage slot={s} sizes="40vw" />
              </div>
            </div>
            <p className="label mt-3 text-ivory/50">{String(i + 1).padStart(2, "0")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}