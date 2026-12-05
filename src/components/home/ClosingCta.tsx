"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowIcon, ArrowLink } from "@/components/ui/ArrowLink";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const TYPES = [
  { id: "wholesale", label: "Wholesale" },
  { id: "export", label: "Export" },
  { id: "general", label: "General" },
] as const;

export function ClosingCta() {
  const [type, setType] = useState<(typeof TYPES)[number]["id"]>("wholesale");
  const sel = TYPES.find((t) => t.id === type)!;
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(`${sel.label} enquiry`)}`;

  return (
    <Spotlight className="bg-ink text-ivory">
      <section data-tone="dark" className="relative overflow-hidden py-32 md:py-52">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-8">
            <Reveal>
              <p className="label text-gold">Start here</p>
            </Reveal>
            <SplitHeading
              text="Let's talk *tea*."
              emClassName="font-serif italic text-lime"
              className="mt-8 font-display text-[clamp(4rem,12vw,12rem)] leading-[0.88] tracking-[-0.05em]"
            />
            <Reveal delay={0.2} className="mt-16">
              <p className="label text-ivory/50">I'm interested in</p>
              <div role="radiogroup" aria-label="Enquiry type" className="mt-5 flex flex-wrap gap-3">
                {TYPES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="radio"
                    aria-checked={type === t.id}
                    onClick={() => setType(t.id)}
                    className={cn(
                      "label relative overflow-hidden rounded-full border px-7 py-4 transition-colors duration-500",
                      type === t.id ? "border-lime text-ink" : "border-ivory/30 hover:border-ivory"
                    )}
                  >
                    {type === t.id && (
                      <motion.span
                        layoutId="enquiry-chip"
                        className="absolute inset-0 bg-lime"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span className="relative">{t.label}</span>
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col items-start justify-end gap-10 md:col-span-4 md:items-end">
            <Magnetic strength={0.3}>
              <a
                href={mail}
                aria-label={`Write to us about ${sel.label.toLowerCase()}`}
                className="group relative grid h-52 w-52 place-items-center overflow-hidden rounded-full border border-ivory/30 transition-colors duration-500 hover:border-lime md:h-64 md:w-64"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-lime transition-transform duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-y-100"
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  className="absolute inset-0 h-full w-full animate-[spin_24s_linear_infinite] text-ivory/70 transition-colors duration-500 group-hover:text-ink"
                >
                  <defs>
                    <path id="cta-ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
                  </defs>
                  <text className="fill-current text-[11px] uppercase tracking-[0.2em]">
                    <textPath href="#cta-ring" textLength="508" lengthAdjust="spacing">
                      Write to us · Wholesale &amp; export ·{" "}
                    </textPath>
                  </text>
                </svg>
                <span className="relative z-10 flex flex-col items-center gap-3 text-ivory transition-colors duration-500 group-hover:text-ink">
                  <span className="font-display text-3xl md:text-4xl">Write</span>
                  <ArrowIcon className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </a>
            </Magnetic>
            <ArrowLink href="/contact">Prefer a form?</ArrowLink>
          </div>
        </div>
      </section>
    </Spotlight>
  );
}