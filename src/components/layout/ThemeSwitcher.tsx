"use client";

import { useEffect, useState } from "react";
import { env } from "@/lib/env";
import { theme as defaultTheme } from "@/content/theme";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { id: "leaf", label: "Fresh Leaf", hex: "#469D32" },
  { id: "forest", label: "Forest", hex: "#076D42" },
] as const;

// Review-only colour chooser. Remove NEXT_PUBLIC_THEME_SWITCHER from the workflow at launch.
export function ThemeSwitcher() {
  const [t, setT] = useState<string>(defaultTheme);
  useEffect(() => {
    setT(document.documentElement.dataset.theme || defaultTheme);
  }, []);
  if (!env.themeSwitcher) return null;

  const pick = (id: string) => {
    document.documentElement.dataset.theme = id;
    try {
      localStorage.setItem("vinds-theme", id);
    } catch {}
    setT(id);
  };

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className="fixed bottom-3 right-3 z-[70] flex items-center gap-1 rounded-full bg-white p-1 shadow-xl"
    >
      <span className="px-3 font-mono text-[10px] uppercase tracking-widest text-neutral-500">Colour</span>
      {OPTIONS.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={t === o.id}
          onClick={() => pick(o.id)}
          className={cn(
            "flex items-center gap-2 rounded-full px-3 py-2 font-mono text-[10px] uppercase tracking-widest transition-colors",
            t === o.id ? "bg-neutral-900 text-white" : "text-neutral-700 hover:bg-neutral-100"
          )}
        >
          <span className="h-3 w-3 rounded-full" style={{ background: o.hex }} />
          {o.label}
        </button>
      ))}
    </div>
  );
}