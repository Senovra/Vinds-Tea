import { cn } from "@/lib/utils";

export function ScrollCue({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex flex-col items-center gap-3 text-ivory", className)}>
      <span className="label [writing-mode:vertical-rl]">Scroll</span>
      <span className="relative block h-14 w-px overflow-hidden bg-ivory/25">
        <span className="absolute inset-0 animate-scrollline bg-ivory" />
      </span>
    </div>
  );
}