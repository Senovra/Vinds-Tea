"use client";

import { useRef } from "react";
import { useMotionOk } from "@/hooks/useMotionOk";
import { cn } from "@/lib/utils";

// A soft light that follows the cursor behind the content (mouse only).
export function Spotlight({
  children,
  className,
  color = "247 248 242",
}: {
  children: React.ReactNode;
  className?: string;
  color?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const ok = useMotionOk();
  const move = (e: React.PointerEvent) => {
    if (!ok || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onPointerMove={move}
      className={cn("relative", className)}
      style={{ "--mx": "70%", "--my": "30%" } as React.CSSProperties}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(640px circle at var(--mx) var(--my), rgb(${color} / 0.13), transparent 60%)`,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}