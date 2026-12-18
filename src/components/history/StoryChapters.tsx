"use client";

import { useState } from "react";
import { story } from "@/content/story";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useMotionOk } from "@/hooks/useMotionOk";
import { cn } from "@/lib/utils";
import { StoryBook } from "./StoryBook";
import { StoryScroll } from "./StoryScroll";

export function StoryChapters() {
  const ok = useMotionOk();
  const wide = useMediaQuery("(min-width: 900px) and (min-height: 560px)");
  const [mode, setMode] = useState<"book" | "quick">("book");
  const chapters = story.chapters.filter((c) => !c.hold);
  if (chapters.length === 0) return null;
  const canBook = wide === true && ok;

  return (
    <>
      {canBook && (
        <div
          data-tone="dark"
          className="flex flex-wrap items-center justify-between gap-4 bg-ink px-5 pb-2 pt-8 text-ivory md:px-10"
        >
          <p className="label text-gold">Read the story</p>
          <div role="group" aria-label="Reading mode" className="flex border border-ivory/25">
            {(
              [
                ["book", "Book view"],
                ["quick", "Quick read"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={mode === id}
                onClick={() => setMode(id)}
                className={cn(
                  "label px-5 py-3 transition-colors",
                  mode === id ? "bg-lime text-ink" : "text-ivory/70 hover:text-ivory"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
      {canBook && mode === "book" ? <StoryBook chapters={chapters} /> : <StoryScroll chapters={chapters} />}
      <div id="after-story" />
    </>
  );
}