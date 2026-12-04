import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
};

export function Button({ href, children, variant = "primary", className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-500 hover:-translate-y-0.5",
        variant === "primary" &&
          "bg-gradient-to-br from-leaf to-forest text-white shadow-[0_8px_30px_-8px_rgb(70_157_50/0.7)] ring-1 ring-white/25 hover:shadow-[0_14px_40px_-8px_rgb(70_157_50/0.95)]",
        variant === "secondary" && "glass-card text-ivory hover:bg-ivory/20",
        variant === "outline" &&
          "border border-forest/40 bg-white/50 text-forest backdrop-blur-md hover:border-leaf hover:bg-white/80",
        className
      )}
    >
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden="true"
        className="relative z-10 transition-transform duration-500 group-hover:translate-x-1"
      >
        →
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
      />
    </Link>
  );
}