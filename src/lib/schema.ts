import { env } from "./env";
import { site } from "@/content/site";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: env.siteUrl,
    logo: `${env.siteUrl}/placeholders/logo.jpg`,
    email: site.email,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "144/6, 15th Lane, Edirisinghe Rd",
      addressLocality: "Nugegoda",
      addressCountry: "LK",
    },
    // Add telephone and sameAs (social URLs) here once the client confirms them
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.shortName,
    url: env.siteUrl,
  };
}

export function faqSchema(faqs: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}