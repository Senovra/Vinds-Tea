import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { about } from "@/content/about";

export const metadata: Metadata = {
  title: "About Us",
  description: "About Vinds Tea International (Pvt) Ltd, a Sri Lankan tea manufacturer, wholesaler and exporter.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero {...about.hero} />

      <section className="bg-ivory py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
          {[
            ["Vision", about.vision],
            ["Mission", about.mission],
          ].map(([t, b]) => (
            <Reveal key={t}>
              <p className="text-xs uppercase tracking-[0.4em] text-gold">{t}</p>
              <p className="mt-4 font-display text-3xl text-forest">{b}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-4xl text-forest">Our values</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <Reveal key={i} delay={i * 0.08} className="border-t border-gold pt-4">
                <h3 className="font-display text-xl text-forest">{v.title}</h3>
                <p className="mt-2 text-sm text-charcoal/80">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
          <Reveal>
            <CloudinaryImage slot="about/philosophy" sizes="(min-width: 768px) 50vw, 100vw" />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl text-forest">{about.philosophy.title}</h2>
            <p className="mt-4 text-charcoal/80">{about.philosophy.body}</p>
            <h3 className="mt-10 font-display text-2xl text-forest">{about.quality.title}</h3>
            <p className="mt-3 text-charcoal/80">{about.quality.body}</p>
            <div className="mt-4">
              <PlaceholderTag label="Copy: client to supply" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-4xl text-forest">Leadership</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {about.leadership.map((p, i) => (
              <div key={i}>
                <CloudinaryImage slot={`about/leadership-0${i + 1}`} sizes="(min-width: 640px) 33vw, 100vw" />
                <p className="mt-4 font-display text-xl text-forest">{p.name}</p>
                <p className="text-sm text-charcoal/70">{p.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}