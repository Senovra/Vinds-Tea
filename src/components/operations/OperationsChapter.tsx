import { ArrowLink } from "@/components/ui/ArrowLink";
import { Drift } from "@/components/ui/Drift";
import { MaskReveal } from "@/components/ui/MaskReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { cn } from "@/lib/utils";
import type { OpChapter } from "@/content/operations";

const shapes = ["diagonal", "circle", "left"] as const;

// Each chapter flips side, tone and image shape so no two feel alike.
export function OperationsChapter({ c, i }: { c: OpChapter; i: number }) {
  const dark = i % 2 === 1;
  return (
    <section
      data-tone={dark ? "dark" : "light"}
      className={cn("relative overflow-hidden py-28 md:py-48", dark ? "bg-ink text-ivory" : "bg-ivory text-ink")}
    >
      <span
        aria-hidden="true"
        className={cn(
          "outline-text pointer-events-none absolute -top-6 font-display text-[28vw] leading-none opacity-[0.08]",
          dark ? "right-0" : "left-0"
        )}
      >
        {c.n}
      </span>
      <div className="relative mx-auto grid max-w-[1600px] items-center gap-14 px-5 md:grid-cols-12 md:px-10">
        <div className={cn("md:col-span-6", dark && "md:col-start-7 md:row-start-1")}>
          <Drift speed={30}>
            <MaskReveal slot={c.slot} variant={shapes[i % 3]} ratio={dark ? "1/1" : "4/5"} />
          </Drift>
        </div>
        <div className={cn("md:col-span-5", dark ? "md:col-start-1 md:row-start-1" : "md:col-start-8")}>
          <Reveal>
            <p className={cn("label", dark ? "text-gold" : "text-gold-deep")}>{c.n}</p>
          </Reveal>
          <SplitHeading
            text={c.title}
            className="mt-6 font-display text-[clamp(3.5rem,8vw,8rem)] leading-[0.9] tracking-[-0.045em]"
          />
          <Reveal delay={0.2}>
            <p className={cn("mt-8 max-w-sm text-lg leading-relaxed", dark ? "text-ivory/75" : "text-ink/75")}>
              {c.text}
            </p>
            <div className="mt-10">
              <ArrowLink href="/contact">Enquire</ArrowLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}