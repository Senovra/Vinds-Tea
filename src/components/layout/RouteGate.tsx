"use client";

import { usePathname } from "next/navigation";
import { pages, isVisible } from "@/content/pages";
import { PendingNotice } from "./PendingNotice";

// One gate for every route: pending pages show a clean notice instead of unfinished content.
export function RouteGate({ children }: { children: React.ReactNode }) {
  const path = (usePathname() ?? "/").replace(/\/$/, "") || "/";
  const page = pages.find((p) => p.href === path);
  if (page && !isVisible(page.status)) return <PendingNotice />;
  return <>{children}</>;
}