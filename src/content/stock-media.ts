// Temporary Unsplash photos (free under the Unsplash License). Shown only when
// NEXT_PUBLIC_SHOW_STOCK=true (or sample mode). A real Cloudinary file always wins.
// To add photos: paste the ID from the end of an Unsplash photo URL.
const u = (id: string, w = 1800) =>
  `https://unsplash.com/photos/${id}/download?force=true&w=${w}`;

const ESTATE = "RA0ulK_q67w"; // tea plantation, Nuwara Eliya
const PEAK = "xnY6wags1qg"; // Ceylon tea country, Lipton's Seat
const HARVEST = "0zPGOUuZqEs"; // women harvesting tea leaves

export const stock: Record<string, string> = {
  "home/hero-poster": u(PEAK, 2400),
  "home/intro-a": u(ESTATE, 1400),
  "home/intro-b": u(HARVEST, 1400),
  "home/intro-c": u(PEAK, 1400),
  "home/index-manufacture": u(PEAK, 1600),
  "home/index-wholesale": u(ESTATE, 1600),
  "home/index-export": u(HARVEST, 1600),
  "home/process-01": u(HARVEST, 1200),
  "home/process-02": u(ESTATE, 1200),
  "home/process-03": u(PEAK, 1200),
  "home/process-04": u(ESTATE, 1200),
  "home/process-05": u(PEAK, 1200),
  "home/process-06": u(HARVEST, 1200),
  "home/process-07": u(ESTATE, 1200),
  "about/philosophy": u(PEAK, 1800),
  "operations/hero": u(ESTATE, 2400),
  "operations/chapter-01": u(PEAK, 1600),
  "operations/chapter-02": u(ESTATE, 1600),
  "operations/chapter-03": u(HARVEST, 1600),
  "operations/factory-01": u(PEAK, 1400),
  "operations/factory-02": u(ESTATE, 1400),
  "operations/factory-03": u(HARVEST, 1400),
  "operations/factory-04": u(PEAK, 1400),
  "operations/factory-05": u(ESTATE, 1400),
  "operations/factory-06": u(HARVEST, 1400),
  "history/milestone-01": u(ESTATE, 1600),
  "history/milestone-02": u(PEAK, 1600),
  "history/milestone-03": u(HARVEST, 1600),
  "history/milestone-04": u(ESTATE, 1600),
  "history/milestone-05": u(PEAK, 1600),
};

// Crop focus so repeated photos feel different.
export const focus: Record<string, string> = {
  "home/intro-a": "30% 60%",
  "home/intro-c": "75% 40%",
  "home/index-manufacture": "20% 50%",
  "home/index-wholesale": "70% 30%",
  "home/index-export": "60% 70%",
  "home/process-02": "15% 65%",
  "home/process-03": "85% 35%",
  "home/process-04": "70% 25%",
  "home/process-05": "10% 70%",
  "home/process-06": "75% 30%",
  "home/process-07": "40% 85%",
  "operations/chapter-02": "70% 40%",
  "operations/chapter-03": "30% 60%",
  "history/milestone-02": "20% 50%",
  "history/milestone-04": "80% 30%",
};