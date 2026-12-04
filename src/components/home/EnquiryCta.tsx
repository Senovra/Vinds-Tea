import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { home } from "@/content/home";

export function EnquiryCta() {
  return (
    <section className="relative overflow-hidden bg-forest py-32 text-center text-ivory md:py-44">
      <div className="absolute inset-0 opacity-30">
        <CloudinaryImage slot="home/hero-poster" fill sizes="100vw" />
      </div>
      <div className="absolute inset-0 bg-forest/70" />
      <div className="relative mx-auto max-w-4xl px-6">
        <SplitHeading
          text={home.cta.title}
          className="font-display text-6xl font-light md:text-9xl"
        />
        <Reveal delay={0.2}>
          <p className="mt-6 text-ivory/80">{home.cta.body}</p>
          <div className="mt-10">
            <Button href="/contact">Send an enquiry</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}