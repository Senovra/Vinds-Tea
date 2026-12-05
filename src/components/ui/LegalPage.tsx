import { PageHero } from "./PageHero";

export type LegalDoc = {
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHero index="§" eyebrow="Legal" title={doc.title} intro={doc.intro} />
      <section data-tone="light" className="bg-ivory text-ink">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 md:grid-cols-[18rem_1fr] md:px-10 md:py-32">
          <nav aria-label="Contents" className="hidden md:block">
            <ol className="sticky top-32 space-y-3">
              {doc.sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#s${i + 1}`} className="label opacity-50 transition-opacity hover:opacity-100">
                    {String(i + 1).padStart(2, "0")} {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-3xl">
            {doc.sections.map((s, i) => (
              <section key={s.heading} id={`s${i + 1}`} className="scroll-mt-32 border-t border-ink/15 py-10">
                <h2 className="font-display text-3xl tracking-[-0.02em]">
                  <span className="label mr-4 text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </h2>
                <p className="mt-4 leading-relaxed text-ink/75">{s.body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}