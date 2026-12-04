import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { PlaceholderTag } from "./PlaceholderTag";
import { SplitHeading } from "./SplitHeading";
import { Reveal } from "./Reveal";

type Props = { eyebrow: string; title: string; intro: string; slot?: string };

export function PageHero({ eyebrow, title, intro, slot = "home/hero-poster" }: Props) {
  return (
    <section className="relative overflow-hidden bg-forest px-6 pb-24 pt-44 text-ivory">
      <div className="absolute inset-0 opacity-25 [&_span]:hidden">
        <CloudinaryImage slot={slot} fill priority sizes="100vw" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-forest/60 to-forest" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal afterLoader>
          <p className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-gold">
            <span className="h-px w-12 bg-gold" />
            {eyebrow}
          </p>
        </Reveal>
        <SplitHeading
          as="h1"
          afterLoader
          delay={0.2}
          text={title}
          className="mt-6 max-w-4xl font-display text-5xl font-light leading-[1.02] md:text-7xl"
        />
        <Reveal afterLoader delay={0.7}>
          <p className="mt-8 max-w-xl text-ivory/80">{intro}</p>
          <div className="mt-4">
            <PlaceholderTag label="Copy: client to supply" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}