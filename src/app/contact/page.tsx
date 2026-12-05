import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { RollText } from "@/components/ui/RollText";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { LocationMap } from "@/components/contact/LocationMap";
import { CopyEmail } from "@/components/layout/CopyEmail";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { location, locationLabel } from "@/content/claims";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Vinds Tea International for wholesale and export enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero index="05" eyebrow={contact.hero.eyebrow} title={contact.hero.title} intro={contact.hero.intro} />
      <section data-tone="light" className="bg-ivory py-24 text-ink md:py-40">
        <div className="mx-auto grid max-w-[1600px] gap-20 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-32">
              <Reveal>
                <p className="label text-gold-deep">Write to us</p>
                <a
                  href={`mailto:${site.email}`}
                  className="group mt-4 block break-all font-display text-[clamp(1.75rem,3.2vw,3.25rem)] leading-none tracking-[-0.03em]"
                >
                  <RollText text={site.email} />
                </a>
                <div className="mt-6 [&_button]:border-ink/30 [&_button]:text-ink [&_button:hover]:bg-ink [&_button:hover]:text-ivory">
                  <CopyEmail email={site.email} />
                </div>
                <p className="label mt-12 text-gold-deep">{locationLabel}</p>
                <p className="mt-3 max-w-xs text-lg leading-relaxed text-ink/80">{location.address}</p>
              </Reveal>
              <LocationMap />
            </div>
          </div>
          <div className="md:col-span-7 md:col-start-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}