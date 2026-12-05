import { env } from "@/lib/env";

export function MediaPlaceholder({ label }: { label: string; slot?: string }) {
  // Public build: a neutral surface with no text. Design preview: a labelled sample frame.
  if (!env.showSamples) {
    return <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-ink-2 to-ink" />;
  }
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink-2 p-4 text-center text-ivory/80">
      <span className="label">{label}</span>
      <span className="label text-ivory/40">Sample image</span>
    </div>
  );
}