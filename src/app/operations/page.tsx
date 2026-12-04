import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { Button } from "@/components/ui/Button";
import { operations as ops } from "@/content/operations";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Operations",
  description: "Tea factories, manufacturing, wholesale and export operations of Vinds Tea International in Sri Lanka.",
};

export default function OperationsPage() {
  return (
    <>
      <PageHero {...ops.hero} />

      <section className="bg-ivory pt-16">
        <div className="mx-auto max-w-7xl px-6">
          <CloudinaryImage slot="operations/hero" sizes="(min-width: 1280px) 1200px, 100vw" />
        </div>
      </section>

      <section className="bg-ivory py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-4xl text-forest">Our factories</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {ops.factories.map((f, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <CloudinaryImage slot={`operations/factory-0${i + 1}`} sizes="(min-width: 768px) 33vw, 100vw" />
                <h3 className="mt-4 font-display text-xl text-forest">{f.name}</h3>
                <p className="text-sm text-gold">{f.place}</p>
                <p className="mt-2 text-sm text-charcoal/80">{f.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-4xl text-forest">From leaf to cup</h2>
          <div className="mt-3">
            <PlaceholderTag label={ops.stageNote} />
          </div>
          <ol className="mt-12 space-y-16">
            {ops.stages.map((s, i) => (
              <li
                key={s}
                className={cn(
                  "grid items-center gap-8 md:grid-cols-2 md:gap-16",
                  i % 2 === 1 && "md:[&>*:first-child]:order-2"
                )}
              >
                <Reveal>
                  <CloudinaryImage slot={`operations/stage-0${i + 1}`} sizes="(min-width: 768px) 50vw, 100vw" />
                </Reveal>
                <Reveal delay={0.1}>
                  <span className="font-display text-5xl text-leaf">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-3xl text-forest">{s}</h3>
                  <p className="mt-3 text-charcoal/80">
                    [Placeholder] Description of this stage. Client to supply.
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ivory py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
          <Reveal>
            <CloudinaryImage slot="operations/qc-01" sizes="(min-width: 768px) 50vw, 100vw" />
            <h2 className="mt-6 font-display text-3xl text-forest">{ops.quality.title}</h2>
            <p className="mt-3 text-charcoal/80">{ops.quality.body}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-gold/40 p-8">
              <h2 className="font-display text-3xl text-forest">Operational facts</h2>
              <ul className="mt-6 divide-y divide-gold/30">
                {ops.facts.map((f) => (
                  <li key={f} className="flex items-center justify-between py-4 text-sm">
                    <span>{f}</span>
                    <PlaceholderTag label="Awaiting figure" />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
          {[
            { ...ops.wholesale, slot: "operations/wholesale" },
            { ...ops.export, slot: "operations/export" },
          ].map((b) => (
            <Reveal key={b.title}>
              <CloudinaryImage slot={b.slot} sizes="(min-width: 768px) 50vw, 100vw" />
              <h2 className="mt-6 font-display text-3xl text-forest">{b.title}</h2>
              <p className="mt-3 text-charcoal/80">{b.body}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Button href="/contact">Send an enquiry</Button>
        </div>
      </section>
    </>
  );
}