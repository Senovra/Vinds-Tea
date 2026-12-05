import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PageCta } from "@/components/ui/PageCta";
import { TimelineReel } from "@/components/history/TimelineReel";
import { history } from "@/content/history";

export const metadata: Metadata = {
  title: "Our History",
  description: "The history and milestones of Vinds Tea International (Pvt) Ltd.",
};

export default function HistoryPage() {
  return (
    <>
      <PageHero index="02" eyebrow="Our history" title={history.hero.title} intro={history.hero.intro} />
      <TimelineReel milestones={history.milestones} />
      <PageCta title="The next chapter starts with a *conversation*." />
    </>
  );
}