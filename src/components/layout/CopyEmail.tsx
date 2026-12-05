"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
        } catch {}
        setDone(true);
        setTimeout(() => setDone(false), 1800);
      }}
      className="label rounded-full border border-ivory/30 px-5 py-3 transition-colors duration-300 hover:bg-ivory hover:text-ink"
    >
      <span aria-live="polite">{done ? "Copied ✓" : "Copy email"}</span>
    </button>
  );
}