"use client";

import { useEffect, useState } from "react";

// Becomes true once the brand loader has finished (or immediately if it never ran).
export function useLoaderDone() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (document.documentElement.dataset.loaded === "1") {
      setDone(true);
      return;
    }
    const on = () => setDone(true);
    window.addEventListener("vinds:loaded", on, { once: true });
    return () => window.removeEventListener("vinds:loaded", on);
  }, []);
  return done;
}