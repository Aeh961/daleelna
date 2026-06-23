import Fuse from "fuse.js";
import { directoryItems } from "./sample-data";
import type { DirectoryItem, RankedDirectoryItem, SearchFilters } from "./types";

const tokenize = (value: string) =>
  value
    .toLowerCase()
    .split(/[^a-z0-9\u0600-\u06ff]+/)
    .filter(Boolean);

const fuse = new Fuse(directoryItems, {
  threshold: 0.38,
  includeScore: true,
  ignoreLocation: true,
  keys: [
    { name: "title", weight: 0.35 },
    { name: "description", weight: 0.25 },
    { name: "category", weight: 0.2 },
    { name: "tags", weight: 0.15 },
    { name: "location", weight: 0.05 }
  ]
});

function tagScore(item: DirectoryItem, tokens: string[]) {
  const haystack = [item.category, item.city, item.state, item.location, ...item.tags].filter(Boolean).join(" ").toLowerCase();
  return tokens.reduce((score, token) => score + (haystack.includes(token) ? 14 : 0), 0);
}

function lexicalScore(item: DirectoryItem, tokens: string[]) {
  const haystack = [item.title, item.description, item.category, item.location, ...item.tags].filter(Boolean).join(" ").toLowerCase();
  return tokens.reduce((score, token) => score + (haystack.includes(token) ? 8 : 0), 0);
}

function filterItems(items: DirectoryItem[], filters: SearchFilters) {
  return items.filter((item) => {
    if (filters.kind && filters.kind !== "all" && item.kind !== filters.kind) return false;
    if (filters.category && item.category !== filters.category) return false;
    if (filters.city && item.city?.toLowerCase() !== filters.city.toLowerCase()) return false;
    if (filters.state && item.state?.toLowerCase() !== filters.state.toLowerCase()) return false;
    return true;
  });
}

export function searchDirectory(filters: SearchFilters): RankedDirectoryItem[] {
  const query = filters.query?.trim() ?? "";
  const tokens = tokenize(query);
  const baseItems = filterItems(directoryItems, filters);

  if (!query) {
    return baseItems.map((item) => ({
      ...item,
      score: item.isVerified ? 12 : 8,
      reasons: item.isVerified ? ["verified listing"] : ["recent listing"]
    }));
  }

  const fuseScores = new Map<string, number>();
  for (const result of fuse.search(query)) {
    fuseScores.set(result.item.id, Math.round((1 - (result.score ?? 1)) * 60));
  }

  return baseItems
    .map((item) => {
      const fuzzy = fuseScores.get(item.id) ?? 0;
      const tag = tagScore(item, tokens);
      const lexical = lexicalScore(item, tokens);
      const verified = item.isVerified ? 5 : 0;
      const score = fuzzy + tag + lexical + verified;
      const reasons = [
        fuzzy > 0 ? "fuzzy text match" : "",
        tag > 0 ? "tag/category match" : "",
        lexical > 0 ? "keyword match" : "",
        verified > 0 ? "verified source" : ""
      ].filter(Boolean);

      return { ...item, score, reasons: reasons.length ? reasons : ["available listing"] };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);
}

export const searchArchitecture = {
  current: ["PostgreSQL full-text search", "Fuse.js fuzzy search", "Tag matching", "Similarity scoring"],
  future: ["Local embedding model adapter", "Vector index table", "Hybrid rank fusion"]
};
