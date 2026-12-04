import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { LocationMap } from "@/components/contact/LocationMap";
import { contact } from "@/content/contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Vinds Tea International for wholesale and export enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero {...contact.hero} />
      <section className="bg-ivory py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2">
          <div>
            <dl className="space-y-6">
              {contact.details.map((d) => (
                <div key={d.label}>
                  <dt className="text-xs uppercase tracking-[0.3em] text-gold">{d.label}</dt>
                  <dd className="mt-1">
                    {"href" in d && d.href ? (
                      <a href={d.href} className="text-lg text-forest hover:text-leaf">
                        {d.value}
                      </a>
                    ) : (
                      <span className="text-lg text-charcoal/80">{d.value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <LocationMap />
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}