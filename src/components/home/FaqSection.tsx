import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { faqs } from "@/content/faq";
import { faqSchema } from "@/lib/schema";

export function FaqSection() {
  return (
    <section data-tone="light" className="bg-ivory py-28 text-ink md:py-44">
      <JsonLd data={faqSchema(faqs)} />
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 md:grid-cols-[1fr_1.6fr] md:px-10">
        <div>
          <Reveal>
            <p className="label text-gold-deep">Questions</p>
          </Reveal>
          <SplitHeading
            text="Good to *know*."
            emClassName="font-serif italic text-gold-deep"
            className="mt-6 font-display text-[clamp(3rem,7vw,7rem)] leading-[0.95] tracking-[-0.04em]"
          />
        </div>
        <div className="border-t border-ink/15">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-b border-ink/15 py-7">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[clamp(1.5rem,2.6vw,2.5rem)] tracking-[-0.02em] transition-transform duration-500 hover:translate-x-2 [&::-webkit-details-marker]:hidden">
                <span className="flex items-baseline gap-5">
                  <span className="label text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                  {f.q}
                </span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/25 text-xl transition-all duration-500 group-open:rotate-45 group-open:bg-ink group-open:text-ivory">
                  +
                </span>
              </summary>
              <p className="mt-5 max-w-xl pl-0 text-lg leading-relaxed text-ink/75 md:pl-10">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}