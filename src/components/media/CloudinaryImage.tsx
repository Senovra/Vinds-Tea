"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { slotMeta } from "@/content/media-slots";
import { stock, focus } from "@/content/stock-media";
import { hasCloudinary, imageSrcSet, imageUrl, publicId } from "@/lib/cloudinary";
import { env } from "@/lib/env";
import { MediaPlaceholder } from "./MediaPlaceholder";
import { cn } from "@/lib/utils";

type Props = {
  slot: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  className?: string;
};

export function CloudinaryImage({
  slot,
  sizes = "100vw",
  priority = false,
  fill = false,
  className,
}: Props) {
  const s = slotMeta(slot);
    const stockUrl = env.showStock ? stock[slot] : undefined;
  // stage 0 = Cloudinary, 1 = stock photo, 2 = branded placeholder
  const [stage, setStage] = useState<0 | 1 | 2>(hasCloudinary ? 0 : stockUrl ? 1 : 2);
  const ref = useRef<HTMLImageElement>(null);

  const next = () => setStage((p) => (p === 0 && stockUrl ? 1 : 2));

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) next();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  const wrapper = cn("relative overflow-hidden", fill && "absolute inset-0", className);
  const style = fill ? undefined : { aspectRatio: s.ratio };

  if (stage === 2) {
    return (
      <div className={wrapper} style={style}>
        <MediaPlaceholder label={s.label} slot={slot} />
      </div>
    );
  }

  const id = publicId(slot);
  const fromCloud = stage === 0;
  return (
    <div className={wrapper} style={style}>
      <img
        key={stage}
        ref={ref}
        src={fromCloud ? imageUrl(id, 1200) : stockUrl}
        srcSet={fromCloud ? imageSrcSet(id) : undefined}
        sizes={fromCloud ? sizes : undefined}
        style={!fromCloud ? { objectPosition: focus[slot] } : undefined}
        alt={s.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onError={next}
        className="h-full w-full object-cover"
      />
      {!fromCloud && env.showPlaceholderTags && (
        <span className="absolute left-3 top-3 rounded-full bg-charcoal/70 px-2 py-0.5 text-[10px] uppercase tracking-widest text-gold">
          Stock photo
        </span>
      )}
    </div>
  );
}