import { pages, isVisible } from "./pages";

export const mainNav = pages.filter((p) => !p.legal && isVisible(p.status));
export const legalNav = pages.filter((p) => p.legal && isVisible(p.status));