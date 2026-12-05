import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PageCta } from "@/components/ui/PageCta";
import { MaskReveal } from "@/components/ui/MaskReveal";
import { AboutChapters } from "@/components/about/AboutChapters";
import { about } from "@/content/about";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "About Us", description: site.description };

export default function AboutPage() {
  return (
    <>
      <PageHero index="01" eyebrow="About us" title={about.hero.title} intro={about.hero.intro} slot="about/philosophy" />
      <AboutChapters chapters={about.chapters} />
      {about.leadership.length > 0 && (
        <section data-tone="dark" className="bg-ink py-28 text-ivory md:py-44">
          <div className="mx-auto max-w-[1600px] px-5 md:px-10">
            <h2 className="font-display text-[clamp(2.5rem,6vw,6rem)] tracking-[-0.04em]">Leadership</h2>
            <div className="mt-16 grid gap-10 sm:grid-cols-3">
              {about.leadership.map((p, i) => (
                <div key={i} className={i === 1 ? "sm:mt-20" : ""}>
                  <MaskReveal slot={`about/leadership-0${i + 1}`} variant={i % 2 ? "up" : "left"} ratio="4/5" />
                  <p className="mt-5 font-display text-2xl">{p.name}</p>
                  <p className="label mt-2 text-gold">{p.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <PageCta />
    </>
  );
}