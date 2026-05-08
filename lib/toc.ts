import type { TocItem } from "@/types/post";

export function extractToc(content: string): TocItem[] {
  const lines = content.split("\n");
  const items: TocItem[] = [];

  for (const line of lines) {
    const trimmed = line.trimStart();
    if (!trimmed.startsWith("#")) continue;

    let level = 0;
    while (level < trimmed.length && trimmed[level] === "#") {
      level++;
    }
    if (level > 4 || level < 1) continue;
    if (trimmed[level] !== " ") continue;

    const rawText = trimmed.slice(level + 1);
    const text = rawText
      .split("*").join("")
      .split("_").join("")
      .split("`").join("")
      .trim();

    const id = text
      .toLowerCase()
      .split(" ").join("-")
      .split("--").join("-")
      .replace(/[^\w-]/g, "")
      .trim();

    items.push({ id, text, level });
  }

  return items;
}
