"use client";

import Link from "next/link";
import { useRef } from "react";
import { useMotionOk } from "@/hooks/useMotionOk";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "./ArrowLink";

type Variant = "primary" | "secondary" | "outline" | "solid" | "outline-dark" | "outline-light";

const kind = {
  primary: "primary",
  solid: "primary",
  secondary: "ghost",
  "outline-dark": "ghost",
  outline: "ink",
  "outline-light": "ink",
} as const;

const look = {
  primary: { text: "text-ivory", disc: "border-leaf bg-leaf text-ink", fill: "bg-ivory", arrow: "group-hover:text-ink" },
  ghost: { text: "text-ivory", disc: "border-ivory/40 text-ivory", fill: "bg-ivory", arrow: "group-hover:text-ink" },
  ink: { text: "text-ink", disc: "border-ink/40 text-ink", fill: "bg-ink", arrow: "group-hover:text-ivory" },
} as const;

const EASE = "ease-[cubic-bezier(0.7,0,0.2,1)]";

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  type = "button",
  disabled,
  onClick,
  className,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: "sm" | "md";
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const l = look[kind[variant]];
  const ok = useMotionOk();
  const disc = useRef<HTMLSpanElement>(null);

  const move = (e: React.PointerEvent) => {
    if (!ok || e.pointerType !== "mouse" || !disc.current) return;
    const r = disc.current.getBoundingClientRect();
    const c = (n: number) => Math.max(-8, Math.min(8, n * 0.18));
    disc.current.style.transform = `translate(${c(e.clientX - (r.left + r.width / 2))}px, ${c(
      e.clientY - (r.top + r.height / 2)
    )}px)`;
  };
  const leave = () => {
    if (disc.current) disc.current.style.transform = "";
  };

  const cls = cn(
    "group inline-flex items-center gap-4 font-mono font-medium uppercase tracking-[0.2em] disabled:opacity-50",
    size === "sm" ? "text-[0.625rem]" : "text-[0.6875rem]",
    l.text,
    className
  );

  const body = (
    <>
      <span className="relative block overflow-hidden">
        <span className={cn("block py-1 transition-transform duration-500", EASE, "group-hover:-translate-y-full")}>
          {children}
        </span>
        <span
          aria-hidden="true"
          className={cn("absolute inset-0 block translate-y-full py-1 transition-transform duration-500", EASE, "group-hover:translate-y-0")}
        >
          {children}
        </span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "hidden h-px bg-current opacity-40 transition-all duration-500 group-hover:opacity-100 md:block",
          size === "sm" ? "w-3 group-hover:w-6" : "w-8 group-hover:w-14"
        )}
      />
      <span
        ref={disc}
        className={cn(
          "relative grid shrink-0 place-items-center overflow-hidden rounded-full border transition-transform duration-300 group-focus-visible:ring-2 group-focus-visible:ring-gold",
          size === "sm" ? "h-10 w-10" : "h-14 w-14",
          l.disc
        )}
      >
        <span
          aria-hidden="true"
          className={cn("absolute inset-0 origin-bottom scale-y-0 rounded-full transition-transform duration-500", EASE, "group-hover:scale-y-100", l.fill)}
        />
        <ArrowIcon className={cn("relative z-10 transition-all duration-500 group-hover:rotate-45", l.arrow)} />
      </span>
    </>
  );

  return href ? (
    <Link href={href} onPointerMove={move} onPointerLeave={leave} className={cls}>
      {body}
    </Link>
  ) : (
    <button type={type} disabled={disabled} onClick={onClick} onPointerMove={move} onPointerLeave={leave} className={cls}>
      {body}
    </button>
  );
}

export { Button as ArrowButton };