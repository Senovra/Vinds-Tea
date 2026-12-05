import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PageCta } from "@/components/ui/PageCta";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { OperationsChapter } from "@/components/operations/OperationsChapter";
import { GalleryStrip } from "@/components/operations/GalleryStrip";
import { ProcessDial } from "@/components/home/ProcessDial";
import { operations as ops } from "@/content/operations";

export const metadata: Metadata = {
  title: "Our Operations",
  description: "Tea manufacturing, wholesale and export from Vinds Tea International's own factories in Sri Lanka.",
};

export default function OperationsPage() {
  return (
    <>
      <PageHero index="03" eyebrow="Our operations" title={ops.hero.title} intro={ops.hero.intro} slot="operations/hero" />

      {ops.chapters.map((c, i) => (
        <OperationsChapter key={c.n} c={c} i={i} />
      ))}

      <ProcessDial />

      {ops.factories.length > 0 && (
        <section data-tone="light" className="bg-ivory py-28 text-ink md:py-44">
          <div className="mx-auto max-w-[1600px] px-5 md:px-10">
            <h2 className="font-display text-[clamp(2.5rem,6vw,6rem)] leading-[0.95] tracking-[-0.04em]">
              Our <span className="font-serif italic text-gold">factories</span>
            </h2>
            <ul className="mt-16 border-t border-ink/15">
              {ops.factories.map((f, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <li className="group flex items-baseline justify-between gap-6 border-b border-ink/15 py-8 transition-all duration-500 hover:bg-ink hover:px-6 hover:text-ivory">
                    <span className="flex items-baseline gap-8">
                      <span className="label text-gold group-hover:text-ivory">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-[clamp(1.75rem,4vw,4rem)] tracking-[-0.03em]">{f.name}</span>
                    </span>
                    <span className="label opacity-60">{f.place}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {ops.facts.length > 0 && (
        <section data-tone="dark" className="bg-ink py-28 text-ivory md:py-44">
          <div className="mx-auto grid max-w-[1600px] gap-px bg-ivory/15 px-5 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
            {ops.facts.map((f) => (
              <div key={f.label} className="group bg-ink p-8 transition-colors duration-500 hover:bg-ivory hover:text-deep">
                <p className="font-display text-[clamp(4rem,8vw,8rem)] leading-none tracking-[-0.05em]">{f.value}</p>
                <p className="label mt-5 text-gold group-hover:text-deep">{f.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {ops.gallery.length > 0 && <GalleryStrip slots={ops.gallery} />}

      <section data-tone="light" className="bg-ivory py-28 text-ink md:py-44">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            <Reveal>
              <p className="label text-gold">Before you write</p>
            </Reveal>
            <SplitHeading
              text="A few details make the first reply *more useful*."
              emClassName="font-serif italic text-gold"
              className="mt-6 font-display text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[1] tracking-[-0.04em]"
            />
          </div>
          <ul className="grid gap-px bg-ink/15 sm:grid-cols-2 md:col-span-7">
            {ops.brief.map((b, i) => (
              <li key={b.title} className="group bg-ivory p-8 transition-colors duration-500 hover:bg-ink hover:text-ivory">
                <span className="label text-gold group-hover:text-ivory">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-display text-3xl tracking-[-0.02em]">{b.title}</h3>
                <p className="mt-3 text-sm opacity-70">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCta />
    </>
  );
}