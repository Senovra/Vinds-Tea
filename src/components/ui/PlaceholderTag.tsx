import { env } from "@/lib/env";

export function PlaceholderTag({ label = "Placeholder" }: { label?: string }) {
  if (!env.showPlaceholderTags) return null;
  return (
    <span className="inline-block rounded-full border border-gold/60 bg-gold/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-gold">
      {label}
    </span>
  );
}