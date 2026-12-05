"use client";

import { useRef } from "react";
import { useMotionOk } from "@/hooks/useMotionOk";
import { cn } from "@/lib/utils";

// Subtle tilt with a moving highlight (mouse only).
export function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const ok = useMotionOk();
  const move = (e: React.PointerEvent) => {
    if (!ok || e.pointerType !== "mouse" || !ref.current) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={cn("group relative transition-transform duration-300 ease-out will-change-transform", className)}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(300px circle at var(--gx,50%) var(--gy,50%), rgb(255 255 255 / 0.22), transparent 60%)" }}
      />
    </div>
  );
}