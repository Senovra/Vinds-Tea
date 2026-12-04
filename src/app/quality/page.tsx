import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { CloudinaryImage } from "@/components/media/CloudinaryImage";
import { quality } from "@/content/quality";

export const metadata: Metadata = {
  title: "Quality & Recognition",
  description: "Certifications, awards and quality standards of Vinds Tea International.",
};

export default function QualityPage() {
  return (
    <>
      <PageHero {...quality.hero} />
      <section className="bg-ivory py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {quality.certificates.map((c, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <CloudinaryImage slot={`quality/cert-0${i + 1}`} sizes="(min-width: 1024px) 33vw, 100vw" />
              <h2 className="mt-4 font-display text-xl text-forest">{c.title}</h2>
              <p className="text-sm text-charcoal/70">{c.issuer}</p>
              <div className="mt-3">
                <PlaceholderTag label="Awaiting certificate" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}