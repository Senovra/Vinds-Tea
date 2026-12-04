import { PlaceholderTag } from "@/components/ui/PlaceholderTag";

export function MediaPlaceholder({ label, slot }: { label: string; slot: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-forest via-forest to-leaf/60 p-4 text-center text-ivory/80">
      <span className="text-xs uppercase tracking-[0.3em]">{label}</span>
      <span className="font-mono text-[11px] text-ivory/50">vinds/{slot}</span>
      <PlaceholderTag label="Awaiting media" />
    </div>
  );
}