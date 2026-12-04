import { HeroSection } from "@/components/home/HeroSection";
import { Marquee } from "@/components/ui/Marquee";
import { IntroSection } from "@/components/home/IntroSection";
import { HorizontalShowcase } from "@/components/home/HorizontalShowcase";
import { StatsSection } from "@/components/home/StatsSection";
import { ProcessDial } from "@/components/home/ProcessDial";
import { FactoryShowcase } from "@/components/home/FactoryShowcase";
import { RecognitionPreview } from "@/components/home/RecognitionPreview";
import { HistoryPreview } from "@/components/home/HistoryPreview";
import { EnquiryCta } from "@/components/home/EnquiryCta";
import { home } from "@/content/home";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Marquee items={home.marquee} />
      <IntroSection />
      <HorizontalShowcase />
      <StatsSection />
      <ProcessDial />
      <FactoryShowcase />
      <RecognitionPreview />
      <HistoryPreview />
      <EnquiryCta />
    </>
  );
}