import { env } from "./env";
import { site } from "@/content/site";

export type EnquiryData = Record<string, string>;
export type EnquiryResult = { ok: true } | { ok: false; error: string };

export async function submitEnquiry(data: EnquiryData): Promise<EnquiryResult> {
  if (data.botcheck) return { ok: true }; // honeypot: silently drop bots
  if (!env.web3formsKey) {
    return {
      ok: false,
      error: `The enquiry form isn't connected yet. Please email ${site.email}.`,
    };
  }
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...data,
        access_key: env.web3formsKey,
        subject: "New enquiry from Vinds Tea website",
        from_name: "Vinds Tea website",
      }),
    });
    const json = await res.json();
    return json.success
      ? { ok: true }
      : { ok: false, error: json.message || "Something went wrong. Please try again." };
  } catch {
    return { ok: false, error: `Network error. Please try again or email ${site.email}.` };
  }
}