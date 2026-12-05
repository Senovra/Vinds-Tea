import { env } from "./env";
import { mediaMap } from "@/content/media-map";

export const hasCloudinary = env.cloudName.length > 0;

const root = `https://res.cloudinary.com/${env.cloudName}`;

export const publicId = (slot: string) => mediaMap[slot]?.id ?? `vinds/${slot}`;

export function imageUrl(id: string, width: number) {
  return `${root}/image/upload/f_auto,q_auto,c_limit,w_${width}/${id}`;
}

export function imageSrcSet(id: string, widths = [480, 768, 1200, 1800, 2400]) {
  return widths.map((w) => `${imageUrl(id, w)} ${w}w`).join(", ");
}

export function videoUrl(id: string, width: number) {
  return `${root}/video/upload/f_auto:video,q_auto,c_limit,w_${width}/${id}`;
}