import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { HeroVideo } from "@/components/media/HeroVideo";
import { Button } from "@/components/ui/Button";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { HeroWordmark } from "./HeroWordmark";
import { RotatingBadge } from "./RotatingBadge";
import { home } from "@/content/home";

export function HeroSection() {
  const { hero } = home;
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-night text-ivory">
      <CloudinaryImage slot="home/hero-poster" fill priority sizes="100vw" />
      <HeroVideo />
      <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-night/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgb(70_157_50/0.28),transparent_60%)]" />

      <div className="relative flex min-h-[100svh] flex-col justify-end">
        <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-10 px-6 pb-[24vw] pt-40 md:pb-[20vw]">
          <div>
            <Reveal afterLoader delay={0.1}>
              <p className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-lime">
                <span className="h-px w-12 bg-lime" />
                {hero.eyebrow}
              </p>
            </Reveal>
            <SplitHeading
              as="h1"
              afterLoader
              delay={0.3}
              text={hero.headline}
              emClassName="italic text-lime"
              className="mt-6 max-w-4xl font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.95]"
            />
            <Reveal afterLoader delay={1}>
              <p className="mt-6 max-w-md text-lg text-ivory/80">{hero.sub}</p>
              <div className="mt-3">
                <PlaceholderTag label="Headline: client to confirm" />
              </div>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button href="/operations">Our Operations</Button>
                <Button href="/contact" variant="secondary">
                  Contact Us
                </Button>
              </div>
            </Reveal>
          </div>
          <Reveal afterLoader delay={1.2} className="hidden md:block">
            <RotatingBadge />
          </Reveal>
        </div>
        <HeroWordmark />
      </div>

      <span
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 z-10 h-16 w-px animate-scrollline bg-ivory/80"
      />
    </section>
  );
}