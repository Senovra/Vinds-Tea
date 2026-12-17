"use client";

import { story } from "@/content/story";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useMotionOk } from "@/hooks/useMotionOk";
import { StoryBook } from "./StoryBook";
import { StoryScroll } from "./StoryScroll";

export function StoryChapters() {
  const ok = useMotionOk();
  const wide = useMediaQuery("(min-width: 900px) and (min-height: 560px)");
  const chapters = story.chapters.filter((c) => !c.hold);
  if (chapters.length === 0) return null;
  return (
    <>
      {wide && ok ? <StoryBook chapters={chapters} /> : <StoryScroll chapters={chapters} />}
      <div id="after-story" />
    </>
  );
}