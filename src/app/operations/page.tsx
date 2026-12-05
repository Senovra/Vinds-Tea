import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PageCta } from "@/components/ui/PageCta";
import { Reveal } from "@/components/ui/Reveal";
import { OperationsChapter } from "@/components/operations/OperationsChapter";
import { GalleryStrip } from "@/components/operations/GalleryStrip";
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

      {ops.factories.length > 0 && (
        <section data-tone="light" className="bg-ivory py-28 text-ink md:py-44">
          <div className="mx-auto max-w-[1600px] px-5 md:px-10">
            <h2 className="font-display text-[clamp(2.5rem,6vw,6rem)] leading-[0.95] tracking-[-0.04em]">
              Our <span className="font-serif italic text-gold-deep">factories</span>
            </h2>
            <ul className="mt-16 border-t border-ink/15">
              {ops.factories.map((f, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <li className="group flex items-baseline justify-between gap-6 border-b border-ink/15 py-8 transition-colors duration-500 hover:bg-ink hover:px-6 hover:text-ivory">
                    <span className="flex items-baseline gap-8">
                      <span className="label text-gold-deep group-hover:text-gold">{String(i + 1).padStart(2, "0")}</span>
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
              <div key={f.label} className="group bg-ink p-8 transition-colors duration-500 hover:bg-ivory hover:text-ink">
                <p className="font-display text-[clamp(4rem,8vw,8rem)] leading-none tracking-[-0.05em]">{f.value}</p>
                <p className="label mt-5 text-gold group-hover:text-gold-deep">{f.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {ops.gallery.length > 0 && <GalleryStrip slots={ops.gallery} />}
      <PageCta />
    </>
  );
}