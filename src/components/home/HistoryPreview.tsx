import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Button } from "@/components/ui/Button";
import { home } from "@/content/home";

export function HistoryPreview() {
  const { history } = home;
  return (
    <section className="bg-mist py-24 md:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-2 md:gap-24">
        <ImageReveal>
          <CloudinaryImage slot="home/history-preview" sizes="(min-width: 768px) 50vw, 100vw" />
        </ImageReveal>
        <div>
          <Reveal>
            <p className="outline-text font-display text-8xl font-light text-forest/60">Year TBC</p>
            <p className="mt-4 text-xs uppercase tracking-[0.4em] text-forest">{history.eyebrow}</p>
          </Reveal>
          <SplitHeading
            text={history.title}
            emClassName="italic text-leaf"
            className="mt-4 font-display text-5xl font-light leading-[1.02] text-forest md:text-6xl"
          />
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-charcoal/80">{history.body}</p>
            <div className="mt-4">
              <PlaceholderTag label="Dates: client to supply" />
            </div>
            <div className="mt-8">
              <Button href="/history">Explore our history</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}