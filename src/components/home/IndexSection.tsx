import { SplitHeading } from "@/components/ui/SplitHeading";
import { IndexList } from "./IndexList";
import { home } from "@/content/home";

export function IndexSection() {
  return (
    <section data-tone="dark" className="bg-ink py-28 text-ivory md:py-44">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="mb-16 flex items-end justify-between gap-8 md:mb-24">
          <SplitHeading
            text={home.index.title}
            emClassName="font-serif italic text-lime"
            className="max-w-4xl font-display text-[clamp(2.5rem,6vw,6rem)] leading-[0.95] tracking-[-0.035em]"
          />
          <p className="label hidden text-gold md:block">01 — 03</p>
        </div>
        <IndexList items={home.index.items} />
      </div>
    </section>
  );
}