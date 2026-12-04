/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/placeholders/logo.jpg"
      alt="Vinds Tea"
      className={cn("rounded-md object-cover", className)}
    />
  );
}