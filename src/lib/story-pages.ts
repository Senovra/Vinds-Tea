import type { Block, Chapter } from "@/content/story";

export type Page =
  | { kind: "title" }
  | { kind: "art"; ci: number }
  | { kind: "text"; ci: number; blocks: Block[]; first: boolean }
  | { kind: "end" }
  | { kind: "back" };

const words = (s: string) => s.trim().split(/\s+/).length;
const weight = (b: Block) =>
  typeof b === "string" ? words(b) : words(b.list.join(" ")) + b.list.length * 5 + (b.sub ? 4 : 0);

// Splits each chapter into pages at paragraph boundaries. `budget` = words per page.
export function buildPages(chapters: Chapter[], budget = 105): Page[] {
  const pages: Page[] = [{ kind: "title" }];
  chapters.forEach((ch, ci) => {
    pages.push({ kind: "art", ci });
    let cur: Block[] = [];
    let used = 0;
    let first = true;
    const flush = () => {
      if (!cur.length) return;
      pages.push({ kind: "text", ci, blocks: cur, first });
      first = false;
      cur = [];
      used = 0;
    };
    for (const b of ch.blocks) {
      const w = weight(b);
      if (used + w > budget && cur.length) flush();
      cur.push(b);
      used += w;
    }
    flush();
  });
  pages.push({ kind: "end" });
  if (pages.length % 2 === 1) pages.push({ kind: "back" });
  return pages;
}