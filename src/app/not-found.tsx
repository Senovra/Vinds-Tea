import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section data-tone="dark" className="flex min-h-screen flex-col items-start justify-end bg-ink px-5 pb-24 pt-40 text-ivory md:px-10">
      <p className="outline-text font-display text-[clamp(8rem,32vw,30rem)] leading-[0.8] text-gold/70">404</p>
      <h1 className="mt-8 font-display text-4xl tracking-[-0.03em] md:text-6xl">
        This page <span className="font-serif italic text-lime">wandered off</span>.
      </h1>
      <div className="mt-10">
        <Button href="/">Back to home</Button>
      </div>
    </section>
  );
}