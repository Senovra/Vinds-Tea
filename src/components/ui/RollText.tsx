import { cn } from "@/lib/utils";

// Each letter rolls up on hover of the nearest `group` parent, one after another.
export function RollText({ text, className }: { text: string; className?: string }) {
  const ease = "ease-[cubic-bezier(0.7,0,0.2,1)]";
  return (
    <span className={cn("inline-flex", className)} aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} aria-hidden="true" className="relative inline-block overflow-hidden py-[0.06em]">
          <span
            className={cn("block transition-transform duration-500", ease, "group-hover:-translate-y-full")}
            style={{ transitionDelay: `${i * 25}ms` }}
          >
            {ch}
          </span>
          <span
            className={cn("absolute left-0 top-full block py-[0.06em] text-lime transition-transform duration-500", ease, "group-hover:-translate-y-full")}
            style={{ transitionDelay: `${i * 25}ms` }}
          >
            {ch}
          </span>
        </span>
      ))}
    </span>
  );
}