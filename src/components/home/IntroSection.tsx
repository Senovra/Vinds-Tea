import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { home } from "@/content/home";

export function IntroSection() {
  const { intro } = home;
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ivory via-[#eef3e6] to-mist py-28 md:py-40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 left-0 select-none font-display text-[26vw] leading-none text-forest/10 outline-text"
      >
        vinds
      </span>
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-[1.2fr_1fr] md:gap-24">
        <div>
          <Reveal>
            <p className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-forest">
              <span className="h-px w-12 bg-gold" />
              {intro.eyebrow}
            </p>
          </Reveal>
          <SplitHeading
            text={intro.title}
            emClassName="italic text-leaf"
            className="mt-6 font-display text-5xl font-light leading-[1.02] text-forest md:text-7xl"
          />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-md text-charcoal/80">{intro.body}</p>
            <div className="mt-4">
              <PlaceholderTag label="Copy: client to supply" />
            </div>
          </Reveal>
        </div>
        <div className="relative">
          <div className="absolute -bottom-6 -right-6 hidden h-full w-full border border-gold md:block" />
          <ImageReveal className="relative">
            <CloudinaryImage slot="home/intro" sizes="(min-width: 768px) 40vw, 100vw" />
          </ImageReveal>
        </div>
      </div>
    </section>
  );
}