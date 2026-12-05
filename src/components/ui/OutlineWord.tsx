import { cn } from "@/lib/utils";

const ease = (f: number) => f * f * (3 - 2 * f);

// Gold-outlined letters. Each letter fades in (blur to sharp) and fills with ivory,
// left to right. With `progress` (0-100) the fill follows loading. Without it, it loops.
export function OutlineWord({
  text = "VINDS",
  progress,
  className,
}: {
  text?: string;
  progress?: number;
  className?: string;
}) {
  const letters = text.split("");
  const n = letters.length;
  return (
    <span aria-hidden="true" className={cn("inline-flex select-none font-serif leading-[0.9]", className)}>
      {letters.map((ch, i) => {
        const start = (i / Math.max(n - 1, 1)) * 55;
        const f = progress === undefined ? 1 : ease(Math.max(0, Math.min(1, (progress - start) / 45)));
        return (
          <span
            key={i}
            className="animate-letterin relative mx-[0.07em] inline-block"
            style={{ animationDelay: `${i * 0.14}s` }}
          >
            <span className="outline-text block text-gold/90">{ch}</span>
            <span
              className={cn(
                "absolute inset-0 block bg-gradient-to-b from-ivory via-[#f1e9d2] to-[#e2cf9c] bg-clip-text text-transparent",
                progress === undefined && "animate-fillup"
              )}
              style={
                progress === undefined
                  ? { animationDelay: `${0.9 + i * 0.25}s` }
                  : { clipPath: `inset(${(1 - f) * 100}% 0 0 0)` }
              }
            >
              {ch}
            </span>
          </span>
        );
      })}
    </span>
  );
}