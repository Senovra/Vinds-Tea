import { env } from "./env";

// Verified content for the public site. Sample content shows only in private review mode.
export const pick = <T,>(live: T, sample: T): T => (env.reviewMode ? sample : live);