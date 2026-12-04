import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Reveal } from "@/components/ui/Reveal";
import { home } from "@/content/home";

export function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-forest via-moss to-night py-28 text-ivory">
      <div className="absolute -right-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-leaf/25 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 h-[30rem] w-[30rem] rounded-full bg-gold/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {home.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1}>
            <div className="glass-card h-full rounded-3xl p-8">
              <p className="bg-gradient-to-b from-ivory to-lime bg-clip-text font-display text-8xl leading-none text-transparent">
                {s.value}
              </p>
              <p className="mt-5 text-xs uppercase tracking-[0.3em] text-gold">{s.label}</p>
              <div className="mt-3">
                <PlaceholderTag label="Awaiting figure" />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}