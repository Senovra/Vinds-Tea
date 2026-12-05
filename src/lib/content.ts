import { env } from "./env";

// Verified content for the public site. Sample content shows only in design-preview mode.
export const pick = <T,>(live: T, sample: T): T => (env.showSamples ? sample : live);