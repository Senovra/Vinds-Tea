import { Reveal } from "@/components/ui/Reveal";
import { story, type Chapter } from "@/content/story";
import { Blk, InViewFacts, pad, typo } from "./StoryParts";

export function StoryScroll({ chapters }: { chapters: Chapter[] }) {
  return (
    <div id="story">
      <section data-tone="dark" className="bg-ink px-5 py-24 text-ivory md:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="label text-gold">A story in {chapters.length} chapters</p>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,9vw,5rem)] leading-[0.98] tracking-[-0.04em]">
            From <span className="font-serif italic text-lime">Adversity</span> to{" "}
            <span className="font-serif italic text-lime">Excellence</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ivory/80">{story.subtitle}</p>
          <p className="mt-4 text-sm leading-relaxed text-ivory/55">{typo(story.tagline)}</p>
        </div>
      </section>

      {chapters.map((ch, i) => (
        <article key={ch.id} id={ch.id}>
          <div data-tone="dark" className="relative overflow-hidden bg-ink px-5 pb-14 pt-16 text-ivory md:px-10">
            <div className="mx-auto max-w-3xl">
              <p
                aria-hidden="true"
                className="outline-text font-display text-[clamp(7rem,32vw,14rem)] leading-[0.8] text-ivory/35"
              >
                {pad(i + 1)}
              </p>
              <p className="label mt-6 text-gold">Chapter {pad(i + 1)}</p>
              <h3 className="mt-3 font-display text-[clamp(2rem,7vw,3.75rem)] leading-[1.02] tracking-[-0.03em]">
                {typo(ch.title)}
              </h3>
              {ch.kicker && (
                <p className="mt-6 font-serif text-xl italic leading-snug text-ivory/85">“{typo(ch.kicker)}”</p>
              )}
              {ch.facts && <InViewFacts facts={ch.facts} />}
            </div>
          </div>
          <div data-tone="light" className="bg-ivory px-5 py-12 text-ink md:px-10">
            <div className="mx-auto max-w-2xl space-y-5 text-[1.0625rem] leading-[1.8] text-ink/85">
              {ch.blocks.map((b, k) => (
                <Reveal key={k}>
                  <Blk b={b} drop={k === 0} />
                </Reveal>
              ))}
            </div>
          </div>
        </article>
      ))}

      <section data-tone="dark" className="bg-ink px-5 py-14 text-center text-ivory">
        <p className="label text-gold">The story continues</p>
        <p className="mt-4 text-xs text-ivory/55">Figures are approximate and were supplied by the company.</p>
      </section>
    </div>
  );
}