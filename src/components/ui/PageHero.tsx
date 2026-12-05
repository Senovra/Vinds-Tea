import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { Reveal } from "./Reveal";
import { SplitHeading } from "./SplitHeading";

export function PageHero({
  eyebrow,
  title,
  intro,
  slot,
  index,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  slot?: string;
  index?: string;
}) {
  return (
    <section data-tone="dark" className="relative overflow-hidden bg-ink px-5 pb-20 pt-44 text-ivory md:px-10 md:pb-32 md:pt-56">
      <div aria-hidden="true" className="absolute -right-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-leaf/15 blur-[120px]" />
      <div className="relative mx-auto grid max-w-[1600px] items-end gap-14 md:grid-cols-12">
        <div className={slot ? "md:col-span-7" : "md:col-span-10"}>
          <Reveal afterLoader>
            <p className="label flex items-center gap-4 text-gold">
              {index && <span>{index}</span>}
              <span className="h-px w-12 bg-gold/60" />
              {eyebrow}
            </p>
          </Reveal>
          <SplitHeading
            as="h1"
            afterLoader
            delay={0.2}
            text={title}
            emClassName="font-serif italic text-lime"
            className="mt-8 font-display text-[clamp(3rem,9vw,9rem)] leading-[0.92] tracking-[-0.04em]"
          />
          {intro && (
            <Reveal afterLoader delay={0.7}>
              <p className="mt-10 max-w-md text-lg leading-relaxed text-ivory/75">{intro}</p>
            </Reveal>
          )}
        </div>
        {slot && (
          <Reveal afterLoader delay={0.5} className="md:col-span-5">
            <CloudinaryImage slot={slot} sizes="(min-width: 768px) 40vw, 100vw" />
          </Reveal>
        )}
      </div>
    </section>
  );
}