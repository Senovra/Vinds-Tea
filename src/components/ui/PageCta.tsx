import { Button } from "./Button";
import { Reveal } from "./Reveal";
import { SplitHeading } from "./SplitHeading";

export function PageCta({ title = "Have a question? *Write* to us." }: { title?: string }) {
  return (
    <section data-tone="dark" className="relative overflow-hidden bg-ink py-28 text-ivory md:py-44">
      <div className="hairline-gold absolute inset-x-0 top-0" />
      <div className="mx-auto flex max-w-[1600px] flex-col gap-12 px-5 md:flex-row md:items-end md:justify-between md:px-10">
        <SplitHeading
          text={title}
          emClassName="font-serif italic text-lime"
          className="max-w-4xl font-display text-[clamp(2.5rem,7vw,7rem)] leading-[0.95] tracking-[-0.04em]"
        />
        <Reveal>
          <Button href="/contact">Get in touch</Button>
        </Reveal>
      </div>
    </section>
  );
}