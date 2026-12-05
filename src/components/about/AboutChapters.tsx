"use client";

import { useEffect, useRef, useState } from "react";
import { ScrubText } from "@/components/ui/ScrubText";
import { cn } from "@/lib/utils";
import type { Chapter } from "@/content/about";

export function AboutChapters({ chapters }: { chapters: readonly Chapter[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.getAttribute("data-i")));
        }),
      { rootMargin: "-40% 0px -50% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [chapters]);

  return (
    <section data-tone="light" className="bg-ivory text-ink">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-28 md:grid-cols-[18rem_1fr] md:px-10 md:py-44">
        <nav aria-label="Chapters" className="hidden md:block">
          <ol className="sticky top-32 space-y-5">
            {chapters.map((c, i) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className={cn(
                    "label flex items-center gap-4 transition-opacity duration-300",
                    i === active ? "opacity-100" : "opacity-40 hover:opacity-80"
                  )}
                >
                  <span className={cn("h-px bg-ink transition-all duration-500", i === active ? "w-12" : "w-5")} />
                  {String(i + 1).padStart(2, "0")} {c.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-40 md:space-y-64">
          {chapters.map((c, i) => (
            <article
              key={c.id}
              id={c.id}
              data-i={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="scroll-mt-32"
            >
              <p className="label text-gold-deep">
                {String(i + 1).padStart(2, "0")} — {c.label}
              </p>
              <ScrubText
                text={c.body}
                className="mt-8 font-display text-[clamp(1.9rem,4vw,4rem)] leading-[1.08] tracking-[-0.03em]"
              />
              {c.items && (
                <ul className="mt-16 grid gap-px bg-ink/15 sm:grid-cols-2">
                  {c.items.map((it) => (
                    <li
                      key={it.title}
                      className="bg-ivory p-8 transition-colors duration-500 hover:bg-ink hover:text-ivory"
                    >
                      <h3 className="font-display text-3xl tracking-[-0.02em]">{it.title}</h3>
                      <p className="mt-3 text-sm opacity-70">{it.text}</p>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}