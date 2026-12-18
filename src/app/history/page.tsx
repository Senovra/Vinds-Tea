import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PageCta } from "@/components/ui/PageCta";
import { TimelineReel } from "@/components/history/TimelineReel";
import { StoryChapters } from "@/components/history/StoryChapters";
import { history } from "@/content/history";

export const metadata: Metadata = {
  title: "Our History",
  description: "The story behind Vinds Tea International: a journey of resilience in Sri Lanka's tea industry.",
};

export default function HistoryPage() {
  const ms = history.milestones;
  return (
    <>
      {/* The hero photo comes from the slot "history/hero". Paste its link in src/content/media-links.ts */}
      <PageHero
        index="02"
        eyebrow="Our history"
        title={history.hero.title}
        intro={history.hero.intro}
        slot="history/hero"
      />
      <StoryChapters />
      {ms.length >= 3 && (
        <div id="timeline">
          <TimelineReel milestones={ms} />
        </div>
      )}
      <PageCta title="Every story starts with a *conversation*." />
    </>
  );
}