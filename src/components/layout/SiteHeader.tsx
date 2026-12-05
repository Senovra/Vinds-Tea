"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { mainNav } from "@/content/navigation";
import { MenuOverlay } from "./MenuOverlay";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = (usePathname() ?? "/").replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [tone, setTone] = useState<"dark" | "light">("dark");
  const last = useRef(0);
  const header = useRef<HTMLElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  // Reads the background under the header and flips the text colour: ink on light, ivory on dark.
  useEffect(() => {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 1;
    const cx = cv.getContext("2d", { willReadFrequently: true });
    const rgba = (css: string) => {
      if (!cx) return [0, 0, 0, 1];
      cx.clearRect(0, 0, 1, 1);
      cx.fillStyle = "#000";
      cx.fillStyle = css;
      cx.fillRect(0, 0, 1, 1);
      const d = cx.getImageData(0, 0, 1, 1).data;
      return [d[0], d[1], d[2], d[3] / 255];
    };
    const detect = (): "dark" | "light" => {
      for (const el of document.elementsFromPoint(window.innerWidth / 2, 44)) {
        if (header.current?.contains(el)) continue;
        const forced = el.closest("[data-tone]") as HTMLElement | null;
        if (forced) return forced.dataset.tone === "light" ? "light" : "dark";
        if (el.tagName === "IMG" || el.tagName === "VIDEO") return "dark";
        const [r, g, b, a] = rgba(getComputedStyle(el).backgroundColor);
        if (a > 0.6) return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.55 ? "light" : "dark";
      }
      return "dark";
    };

    let raf = 0;
    const run = () => {
      raf = 0;
      setTone(detect());
      const y = window.scrollY;
      setHidden(y > 240 && y > last.current);
      last.current = y;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    const t = setTimeout(run, 150);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    btn.current?.focus();
  }, []);

  const light = tone === "light" && !open;
  const links = [{ href: "/", label: "Home" }, ...mainNav.filter((n) => n.href !== "/contact")];

  return (
    <>
            <header
        data-tone={light ? "light" : "dark"}
        ref={header}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,color] duration-500",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          light ? "text-ink" : "text-ivory"
        )}
      >
        <div className="px-3 pt-3 md:px-6 md:pt-4">
          <div
            className={cn(
              "mx-auto flex max-w-[1600px] items-center justify-between rounded-full border px-3 py-2 backdrop-blur-xl transition-colors duration-500 md:px-5",
              light
                ? "border-ink/10 bg-white/55 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.25)]"
                : "border-ivory/15 bg-ivory/10"
            )}
          >
            <Link href="/" aria-label="Vinds Tea, home" onClick={() => setOpen(false)}>
              <Logo className="h-10 w-10 md:h-11 md:w-11" />
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className="group label relative py-2"
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-px origin-left bg-current transition-transform duration-500",
                      pathname === l.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              ))}
              <Button href="/contact" size="sm" variant={light ? "outline" : "secondary"}>
                Enquire
              </Button>
            </nav>

            <button
              ref={btn}
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
              className="label flex h-10 items-center gap-3 rounded-full border border-current/40 px-5 md:hidden"
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span aria-hidden="true" className="grid gap-[5px]">
                <span className="block h-px w-5 bg-current" />
                <span className="block h-px w-3 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MenuOverlay open={open} onClose={close} />
    </>
  );
}