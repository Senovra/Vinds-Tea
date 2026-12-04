import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Timeline } from "@/components/history/Timeline";
import { history } from "@/content/history";

export const metadata: Metadata = {
  title: "Our History",
  description: "The history and milestones of Vinds Tea International (Pvt) Ltd.",
};

export default function HistoryPage() {
  return (
    <>
      <PageHero {...history.hero} />
      <Timeline milestones={history.milestones} />
    </>
  );
}