import { PageHero } from "./PageHero";

export type LegalDoc = {
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={doc.title} intro={doc.intro} />
      <article className="mx-auto max-w-3xl px-6 py-20">
        {doc.sections.map((s, i) => (
          <section key={s.heading} className="mb-10">
            <h2 className="font-display text-2xl text-forest">
              {i + 1}. {s.heading}
            </h2>
            <p className="mt-3 leading-relaxed text-charcoal/80">{s.body}</p>
          </section>
        ))}
      </article>
    </>
  );
}