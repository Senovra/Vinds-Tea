import { ArrowLink } from "@/components/ui/ArrowLink";

export function PendingNotice() {
  return (
    <section className="flex min-h-screen flex-col items-start justify-end bg-ink px-5 pb-24 pt-40 text-ivory md:px-10">
      <meta name="robots" content="noindex,nofollow" />
      <p className="label text-gold">In preparation</p>
      <h1 className="mt-6 max-w-5xl font-display text-[clamp(3rem,9vw,8rem)] leading-[0.95] tracking-[-0.03em]">
        This section is being <span className="font-serif italic text-leaf">prepared</span>.
      </h1>
      <div className="mt-12 flex gap-8">
        <ArrowLink href="/">Home</ArrowLink>
        <ArrowLink href="/contact">Contact</ArrowLink>
      </div>
    </section>
  );
}