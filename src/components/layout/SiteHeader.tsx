"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { mainNav } from "@/content/navigation";
import { MobileMenu } from "./MobileMenu";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 300 && y > last.current);
      last.current = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-4 z-50 px-4 transition-transform duration-500",
          hidden && !open ? "-translate-y-[170%]" : "translate-y-0"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between rounded-full border border-ivory/15 py-2 pl-2 pr-3 text-ivory backdrop-blur-xl transition-all duration-500 md:pr-2",
            scrolled ? "bg-night/70 shadow-2xl" : "bg-night/35"
          )}
        >
          <Link href="/" onClick={() => setOpen(false)} aria-label="Vinds Tea home">
            <Logo className="h-11 w-11 rounded-full" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium tracking-wide text-ivory/80 transition-colors hover:text-lime"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Button href="/contact" className="hidden py-2.5 md:inline-flex">
            Enquire
          </Button>

          <button
            type="button"
            className="px-4 text-xs font-semibold tracking-[0.3em] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "CLOSE" : "MENU"}
          </button>
        </div>
      </header>
      {open && <MobileMenu onNavigate={() => setOpen(false)} />}
    </>
  );
}