import { pick } from "@/lib/content";

export type Item = { title: string; issuer: string; year: string; scope: string; slot: string };
type Quality = {
  hero: { title: string; intro: string };
  certifications: Item[];
  awards: Item[];
};

// Add only real, documented items. Never invent certifications or awards.
const live: Quality = {
  hero: { title: "Quality & *recognition*", intro: "Certifications and awards held by Vinds Tea International." },
  certifications: [],
  awards: [],
};

const sample: Quality = {
  ...live,
  certifications: [
    { title: "[Sample] Certification name", issuer: "[Sample] Issuing body", year: "[Year]", scope: "[Sample] What it covers", slot: "quality/cert-01" },
    { title: "[Sample] Certification name", issuer: "[Sample] Issuing body", year: "[Year]", scope: "[Sample] What it covers", slot: "quality/cert-02" },
    { title: "[Sample] Certification name", issuer: "[Sample] Issuing body", year: "[Year]", scope: "[Sample] What it covers", slot: "quality/cert-03" },
  ],
  awards: [
    { title: "[Sample] Award name", issuer: "[Sample] Awarding body", year: "[Year]", scope: "[Sample] Category", slot: "quality/award-01" },
    { title: "[Sample] Award name", issuer: "[Sample] Awarding body", year: "[Year]", scope: "[Sample] Category", slot: "quality/award-02" },
  ],
};

export const quality = pick(live, sample);