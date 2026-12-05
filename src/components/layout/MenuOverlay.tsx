"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { mainNav } from "@/content/navigation";
import { site } from "@/content/site";
import { location, locationLabel } from "@/content/claims";
import { useMotionOk } from "@/hooks/useMotionOk";
import { cn } from "@/lib/utils";

const CLOSED = "circle(0% at 94% 44px)";
const OPEN = "circle(150% at 94% 44px)";

export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ok = useMotionOk();
  const pathname = (usePathname() ?? "/").replace(/\/$/, "") || "/";
  const first = useRef<HTMLAnchorElement>(null);
  const items = [{ href: "/", label: "Home" }, ...mainNav];
  const socials = site.socials.filter((s) => s.href);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    first.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-40 overflow-y-auto bg-ink text-ivory"
          initial={ok ? { clipPath: CLOSED } : { opacity: 0 }}
          animate={ok ? { clipPath: OPEN } : { opacity: 1 }}
          exit={ok ? { clipPath: CLOSED } : { opacity: 0 }}
          transition={{ duration: ok ? 0.8 : 0.15, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="mx-auto grid min-h-full max-w-[1600px] gap-12 px-5 pb-10 pt-28 md:grid-cols-[1.7fr_1fr] md:px-10 md:pt-32">
            <nav aria-label="Primary" className="group/menu flex flex-col self-start">
              {items.map((it, i) => {
                const active = pathname === it.href;
                return (
                  <Link
                    key={it.href}
                    ref={i === 0 ? first : undefined}
                    href={it.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className="group/link flex items-baseline gap-4 border-b border-ivory/10 py-3 transition-opacity duration-300 group-hover/menu:opacity-30 hover:opacity-100! md:gap-8 md:py-4"
                  >
                    <span className="label w-8 shrink-0 text-gold">{String(i).padStart(2, "0")}</span>
                    <span
                      className={cn(
                        "font-display text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] tracking-[-0.03em] transition-transform duration-500 group-hover/link:translate-x-3",
                        active && "text-leaf"
                      )}
                    >
                      {it.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <aside className="glass-card self-end p-6 md:p-8">
              <p className="label text-gold">Enquiries</p>
              <a href={`mailto:${site.email}`} className="mt-3 block text-lg hover:text-leaf">
                {site.email}
              </a>
              <p className="label mt-8 text-gold">{locationLabel}</p>
              <p className="mt-3 leading-relaxed text-ivory/80">{location.address}</p>
              {socials.length > 0 && (
                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                  {socials.map((s) => (
                    <li key={s.name}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="label hover:text-leaf"
                      >
                        {s.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </aside>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}