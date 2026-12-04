import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Button } from "@/components/ui/Button";
import { home } from "@/content/home";

export function RecognitionPreview() {
  const { recognition } = home;
  return (
    <section className="bg-ivory py-24 text-center md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-forest">{recognition.eyebrow}</p>
        </Reveal>
        <SplitHeading
          text={recognition.title}
          emClassName="italic text-leaf"
          className="mt-6 font-display text-5xl font-light text-forest md:text-7xl"
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-md text-charcoal/80">{recognition.body}</p>
          <div className="mt-12 flex flex-wrap justify-center gap-8">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="flex h-36 w-36 flex-col items-center justify-center rounded-full border border-gold text-forest"
              >
                <span className="font-display text-3xl">0{n}</span>
                <span className="mt-1 text-[10px] uppercase tracking-[0.25em]">Certificate</span>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <PlaceholderTag label="Awaiting certificates" />
          </div>
          <div className="mt-10">
            <Button href="/quality" variant="outline">
              Quality & recognition
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}