"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const TYPES = ["Wholesale", "Export", "General"] as const;

export function ClosingCta() {
  const [type, setType] = useState<(typeof TYPES)[number]>("Wholesale");
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(`${type} enquiry`)}`;

  return (
    <Spotlight className="bg-ink text-ivory">
      <section data-tone="dark" className="relative">
        <div className="hairline-gold absolute inset-x-0 top-0" />
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 py-24 md:grid-cols-12 md:gap-16 md:px-10 md:py-32">
          <div className="md:col-span-6">
            <Reveal>
              <p className="label text-gold">Start a conversation</p>
            </Reveal>
            <SplitHeading
              text="Let's talk *tea*."
              emClassName="font-serif italic text-lime"
              className="mt-6 font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.04em]"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm leading-relaxed text-ivory/75">
                For wholesale and export enquiries, tell us what you are looking for and we will take it from there.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="md:col-span-6 lg:col-span-5 lg:col-start-8">
            <div className="glass-card rounded-2xl p-7 md:p-9">
              <p className="label text-ivory/60">I&apos;m interested in</p>
              <div role="radiogroup" aria-label="Enquiry type" className="mt-4 flex flex-wrap gap-2">
                {TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={type === t}
                    onClick={() => setType(t)}
                    className={cn(
                      "label relative overflow-hidden rounded-full border px-5 py-3 transition-colors duration-500",
                      type === t ? "border-lime text-ink" : "border-ivory/30 hover:border-ivory"
                    )}
                  >
                    {type === t && (
                      <motion.span
                        layoutId="enquiry-chip"
                        className="absolute inset-0 bg-lime"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span className="relative">{t}</span>
                  </button>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-ivory/15 pt-6">
                <a href={`mailto:${site.email}`} className="text-sm text-ivory/80 transition-colors hover:text-ivory">
                  {site.email}
                </a>
                <Button href={mail} size="sm">
                  Write to us
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </Spotlight>
  );
}