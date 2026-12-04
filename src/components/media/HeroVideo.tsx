"use client";

import { useEffect, useState } from "react";
import { hasCloudinary, publicId, videoUrl } from "@/lib/cloudinary";
import { env } from "@/lib/env";
import { useMotionOk } from "@/hooks/useMotionOk";
import { cn } from "@/lib/utils";

export function HeroVideo() {
  const ok = useMotionOk();
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ok) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    if (conn?.saveData) return;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    if (hasCloudinary) {
      setSrc(videoUrl(publicId("home/hero-drone"), mobile ? 720 : 1600));
    } else {
      setSrc(env.placeholderHeroVideo || `${env.basePath}/placeholders/hero.mp4`);
    }
  }, [ok]);

  if (!src) return null;

  return (
    <video
      className={cn(
        "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000",
        ready ? "opacity-100" : "opacity-0"
      )}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      onLoadedData={(e) => {
        e.currentTarget.muted = true;
        e.currentTarget.play().catch(() => {});
      }}
      onCanPlay={() => setReady(true)}
      onError={() => setSrc(null)}
    />
  );
}