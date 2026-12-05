import { Button } from "./Button";
import { Reveal } from "./Reveal";
import { SplitHeading } from "./SplitHeading";

export function PageCta({ title = "Have a question? *Write* to us." }: { title?: string }) {
  return (
    <section data-tone="dark" className="relative bg-ink py-20 text-ivory md:py-28">
      <div className="hairline-gold absolute inset-x-0 top-0" />
      <div className="mx-auto flex max-w-[1600px] flex-col gap-10 px-5 md:flex-row md:items-center md:justify-between md:px-10">
        <SplitHeading
          text={title}
          emClassName="font-serif italic text-lime"
          className="max-w-3xl font-display text-[clamp(2rem,4.5vw,4.25rem)] leading-[1] tracking-[-0.035em]"
        />
        <Reveal>
          <Button href="/contact">Get in touch</Button>
        </Reveal>
      </div>
    </section>
  );
}