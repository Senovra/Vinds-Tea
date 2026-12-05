import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PageCta } from "@/components/ui/PageCta";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { MaskReveal } from "@/components/ui/MaskReveal";
import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { TiltCard } from "@/components/quality/TiltCard";
import { quality } from "@/content/quality";

export const metadata: Metadata = {
  title: "Quality & Recognition",
  description: "Certifications and awards held by Vinds Tea International.",
};

export default function QualityPage() {
  const { certifications, awards } = quality;
  return (
    <>
      <PageHero index="04" eyebrow="Quality & recognition" title={quality.hero.title} intro={quality.hero.intro} />

      {certifications.length > 0 && (
        <section data-tone="light" className="bg-ivory py-28 text-ink md:py-44">
          <div className="mx-auto max-w-[1600px] px-5 md:px-10">
            <SplitHeading
              text="Our *certifications*"
              emClassName="font-serif italic text-gold-deep"
              className="font-display text-[clamp(2.5rem,6vw,6rem)] leading-[0.95] tracking-[-0.04em]"
            />
            <div className="mt-20 grid gap-12 md:grid-cols-3">
              {certifications.map((c, i) => (
                <Reveal key={i} delay={i * 0.1} className={i === 1 ? "md:mt-24" : ""}>
                  <TiltCard className="overflow-hidden bg-white shadow-[0_30px_60px_-30px_rgb(0_0_0/0.35)]">
                    <CloudinaryImage slot={c.slot} sizes="(min-width: 768px) 33vw, 100vw" />
                  </TiltCard>
                  <p className="label mt-6 text-gold-deep">{c.year}</p>
                  <h3 className="mt-2 font-display text-3xl tracking-[-0.02em]">{c.title}</h3>
                  <p className="mt-2 text-sm text-ink/70">{c.issuer}</p>
                  <p className="text-sm text-ink/70">{c.scope}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {awards.length > 0 && (
        <section data-tone="dark" className="bg-ink py-28 text-ivory md:py-44">
          <div className="mx-auto max-w-[1600px] px-5 md:px-10">
            <SplitHeading
              text="Awards & *recognition*"
              className="font-display text-[clamp(2.5rem,6vw,6rem)] leading-[0.95] tracking-[-0.04em]"
            />
            <div className="mt-20 border-t border-ivory/15">
              {awards.map((a, i) => (
                <div key={i} className="group grid items-center gap-8 border-b border-ivory/15 py-12 md:grid-cols-12">
                  <p className="outline-text font-display text-[clamp(4rem,10vw,10rem)] leading-none text-gold/70 transition-colors duration-700 group-hover:text-lime md:col-span-4">
                    {a.year}
                  </p>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-3xl tracking-[-0.02em] md:text-4xl">{a.title}</h3>
                    <p className="label mt-4 text-gold">{a.issuer}</p>
                    <p className="mt-2 text-ivory/70">{a.scope}</p>
                  </div>
                  <div className="md:col-span-4">
                    <MaskReveal slot={a.slot} variant={i % 2 ? "up" : "left"} ratio="4/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <PageCta />
    </>
  );
}