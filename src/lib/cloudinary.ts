import { env } from "./env";
import { mediaMap } from "@/content/media-map";
import { mediaLinks } from "@/content/media-links";

export const hasCloudinary = env.cloudName.length > 0;

const root = `https://res.cloudinary.com/${env.cloudName}`;

type Ref = { id: string; type?: "image" | "video" };

// Accepts a full Cloudinary link ("Copy URL" in the Media Library) or a plain public ID.
function parse(input: string): Ref {
  const s = input.trim().split("?")[0];
  const m = s.match(/\/(image|video)\/upload\/(.+)$/);
  if (!m) return { id: s.replace(/^\/+/, "") }; // a plain public ID
  let rest = m[2];
  const v = rest.match(/(?:^|\/)v\d+\/(.+)$/);
  if (v) rest = v[1]; // drop any transformations and the version number
  rest = rest.replace(/\.[a-z0-9]{2,4}$/i, ""); // drop the file extension
  return { id: rest, type: m[1] as "image" | "video" };
}

// Priority: 1) link pasted in media-links.ts  2) older media-map.ts  3) default "vinds/<slot>"
export function resolveMedia(slot: string): Ref {
  const link = mediaLinks[slot]?.trim();
  if (link) return parse(link);
  return mediaMap[slot] ?? { id: `vinds/${slot}` };
}

export const publicId = (slot: string) => resolveMedia(slot).id;

// True when a real file has been assigned to this slot.
export const hasMedia = (slot: string) => Boolean(mediaLinks[slot]?.trim() || mediaMap[slot]);

export function imageUrl(id: string, width: number) {
  return `${root}/image/upload/f_auto,q_auto,c_limit,w_${width}/${id}`;
}

export function imageSrcSet(id: string, widths = [480, 768, 1200, 1800, 2400]) {
  return widths.map((w) => `${imageUrl(id, w)} ${w}w`).join(", ");
}

export function videoUrl(id: string, width: number) {
  return `${root}/video/upload/f_auto:video,q_auto,c_limit,w_${width}/${id}`;
}