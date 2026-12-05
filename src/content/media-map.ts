// Point a site slot at a REAL Cloudinary public ID. Slots not listed here use "vinds/<slot>".
// Example:
//   "home/hero-drone": { id: "client-folder/drone-estate-01", type: "video" },
export const mediaMap: Record<string, { id: string; type?: "image" | "video" }> = {};