import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { faqs } from "@/content/faq";
import { faqSchema } from "@/lib/schema";

export function FaqSection() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <JsonLd data={faqSchema(faqs)} />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[1fr_1.5fr]">
        <div>
          <Reveal>
            <p className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-forest">
              <span className="h-px w-12 bg-gold" />
              Questions
            </p>
          </Reveal>
          <SplitHeading
            text="Good to *know*."
            emClassName="italic text-leaf"
            className="mt-6 font-display text-6xl text-forest md:text-7xl"
          />
        </div>
        <div className="divide-y divide-forest/15 border-y border-forest/15">
          {faqs.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-3xl text-forest md:text-4xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-3xl text-leaf transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-xl text-charcoal/80">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}