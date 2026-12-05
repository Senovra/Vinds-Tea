import { env } from "@/lib/env";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";

export function MediaPlaceholder({ label, slot }: { label: string; slot: string }) {
  // Public build: a neutral dark surface with no text. Review mode: labelled.
  if (!env.reviewMode) {
    return <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-ink-2 to-ink" />;
  }
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink-2 p-4 text-center text-ivory/80">
      <span className="label">{label}</span>
      <span className="font-mono text-[11px] text-ivory/50">vinds/{slot}</span>
      <PlaceholderTag label="Awaiting media" />
    </div>
  );
}