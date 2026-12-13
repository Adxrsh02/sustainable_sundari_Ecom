// Typo-tolerant product search. Pure and dependency-free, so it runs on the server (/search) and in
// the browser (overlay). To move to D1 FTS5, replace rankProducts with a query behind the same shape.
import type { SearchItem } from "./types";

const STOP_WORDS = new Set(["a", "an", "and", "for", "of", "the", "with"]);

/** Query word -> other words that mean the same thing to a shopper. */
const SYNONYMS: Record<string, string[]> = {
  chain: ["necklace"],
  necklace: ["chain"],
  kada: ["bangle", "bracelet"],
  bangle: ["kada", "bracelet"],
  bracelet: ["kada", "bangle"],
  earring: ["ear", "stud"],
  stud: ["earring"],
};

const clean = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** Very light plural stemming: earrings -> earring, rings -> ring. */
const stem = (word: string) =>
  word.length > 3 && word.endsWith("s") && !word.endsWith("ss") ? word.slice(0, -1) : word;

export const tokenize = (text: string): string[] =>
  clean(text)
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP_WORDS.has(w))
    .map(stem);

/** Damerau-Levenshtein distance (adjacent swaps count as one edit). */
function distance(a: string, b: string): number {
  let beforePrev: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        row[j] = Math.min(row[j], beforePrev[j - 2] + 1);
      }
    }
    beforePrev = prev;
    prev = row;
  }
  return prev[b.length];
}

/** How well a query token matches one word: 1 exact, 0.8 prefix, 0.5 typo, 0 none. */
function wordScore(token: string, word: string, typos = true): number {
  if (word === token) return 1;
  if (token.length >= 2 && word.startsWith(token)) return 0.8;
  if (!typos || token.length < 4) return 0;
  const allowed = token.length >= 7 ? 2 : 1;
  if (Math.abs(word.length - token.length) > allowed) return 0;
  return distance(token, word) <= allowed ? 0.5 : 0;
}

function tokenScore(token: string, words: readonly string[], typos: boolean): number {
  let best = 0;
  for (const word of words) {
    best = Math.max(best, wordScore(token, word, typos));
    if (SYNONYMS[token]?.includes(word)) best = Math.max(best, 0.7);
  }
  return best;
}

/** Every query word must match somewhere; better fields and closer matches rank higher. */
export function rankProducts<T extends SearchItem>(query: string, items: readonly T[]): T[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];

  return items
    .map((item, order) => {
      // No typo matching in long descriptions: "brings" would match "ring".
      const fields: Array<[words: string[], weight: number, typos: boolean]> = [
        [tokenize(item.name), 3, true],
        [tokenize(item.category), 2, true],
        [tokenize(item.tags.join(" ")), 2, true],
        [tokenize(item.description), 1, false],
      ];
      let total = 0;
      for (const token of tokens) {
        const score = Math.max(
          ...fields.map(([words, weight, typos]) => tokenScore(token, words, typos) * weight),
        );
        if (score === 0) return { item, order, total: 0 };
        total += score;
      }
      return { item, order, total };
    })
    .filter((r) => r.total > 0)
    .sort((a, b) => b.total - a.total || a.order - b.order)
    .map((r) => r.item);
}

/** Splits `text` into plain and matched parts, for <mark> highlighting. */
export function highlightParts(text: string, query: string): Array<{ text: string; hit: boolean }> {
  const tokens = tokenize(query);
  return text.split(/(\s+|-)/).flatMap((part) => {
    const word = stem(clean(part));
    if (!word) return [{ text: part, hit: false }];
    const exactPrefix = tokens.find((t) => clean(part).startsWith(t));
    if (exactPrefix) {
      return [
        { text: part.slice(0, exactPrefix.length), hit: true },
        { text: part.slice(exactPrefix.length), hit: false },
      ].filter((p) => p.text);
    }
    return [{ text: part, hit: tokens.some((t) => wordScore(t, word) > 0) }];
  });
}
