import { highlightParts } from "@/lib/search";

export function Highlight({ text, query }: { text: string; query: string }) {
  return highlightParts(text, query).map((part, i) =>
    part.hit ? (
      <mark key={i} className="rounded-sm bg-blush-pink text-deep-berry">
        {part.text}
      </mark>
    ) : (
      part.text
    ),
  );
}
