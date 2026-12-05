import Link from "next/link";
import { cn } from "@/lib/utils";

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 12 12 2M5 2h7v7" />
    </svg>
  );
}

// Text link: hairline underline that draws left to right, diagonal arrow.
// Inherits the colour of its container, so it works on ink and on ivory.
export function ArrowLink({
  href,
  children,
  className,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(
        "group inline-flex items-center gap-3 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.18em]",
        className
      )}
    >
      <span className="relative pb-1.5">
        {children}
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-current opacity-30" />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-x-100"
        />
      </span>
      <ArrowIcon className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}