// Unsplash placeholder photos (free under the Unsplash License).
// Replaced automatically when a matching file exists in Cloudinary.
const u = (id: string, w = 1800) =>
  `https://unsplash.com/photos/${id}/download?force=true&w=${w}`;

const NUWARA_ELIYA = "RA0ulK_q67w"; // Tea plantation, Nuwara Eliya, Sri Lanka
const LIPTONS_SEAT = "xnY6wags1qg"; // Ceylon tea, Lipton's Seat, Sri Lanka

export const stock: Record<string, string> = {
  "home/hero-poster": u(LIPTONS_SEAT, 2400),
  "home/intro": u(NUWARA_ELIYA, 1400),
  "home/cap-manufacturing": u(NUWARA_ELIYA, 1400),
  "home/cap-wholesale": u(LIPTONS_SEAT, 1400),
  "home/cap-export": u(NUWARA_ELIYA, 1400),
  "home/factory-feature": u(LIPTONS_SEAT, 2400),
  "home/history-preview": u(NUWARA_ELIYA, 1400),
  "about/philosophy": u(LIPTONS_SEAT, 1800),
  "operations/hero": u(NUWARA_ELIYA, 2400),
  "history/milestone-01": u(NUWARA_ELIYA, 1400),
};