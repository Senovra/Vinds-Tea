import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Button } from "@/components/ui/Button";
import { home } from "@/content/home";

export function FactoryShowcase() {
  const { factory } = home;
  return (
    <section className="relative bg-charcoal text-ivory">
      <Parallax className="h-[90vh]">
        <CloudinaryImage slot="home/factory-feature" fill sizes="100vw" />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-charcoal/40" />
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-16 md:pb-24">
        <Reveal>
          <p className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-gold">
            <span className="h-px w-12 bg-gold" />
            {factory.eyebrow}
          </p>
        </Reveal>
        <SplitHeading
          text={factory.title}
          className="mt-6 max-w-4xl font-display text-5xl font-light leading-[1] md:text-8xl"
        />
        <Reveal delay={0.2}>
          <p className="mt-6 text-sm text-ivory/70">{factory.caption}</p>
          <div className="mt-3">
            <PlaceholderTag label="Factory photo: client to supply" />
          </div>
          <div className="mt-8">
            <Button href="/operations">Visit our factories</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}