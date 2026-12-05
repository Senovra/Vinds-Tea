import { HeroStage } from "@/components/home/HeroStage";
import { IntroCollage } from "@/components/home/IntroCollage";
import { IndexSection } from "@/components/home/IndexSection";
import { ProcessDial } from "@/components/home/ProcessDial";
import { FaqSection } from "@/components/home/FaqSection";
import { ClosingCta } from "@/components/home/ClosingCta";

export default function HomePage() {
  return (
    <>
      <HeroStage />
      <IntroCollage />
      <IndexSection />
      <ProcessDial />
      <FaqSection />
      <ClosingCta />
    </>
  );
}