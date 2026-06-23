"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { categories } from "@/data/seed-content";
import { cities, states } from "@/lib/sample-data";
import { searchDirectory } from "@/lib/search";
import { ItemCard } from "./item-card";

export function SearchPanel({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("all");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const results = useMemo(
    () =>
      searchDirectory({
        query,
        kind: kind as never,
        category: category || undefined,
        city: city || undefined,
        state: state || undefined
      }).slice(0, compact ? 4 : 12),
    [query, kind, category, city, state, compact]
  );

  return (
    <section className="w-full">
      <div className="rounded-lg border border-ink/10 bg-white p-3 shadow-soft">
        <div className="flex flex-col gap-3 md:flex-row">
          <label className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/45" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search arab grocery near bellevue, immigration lawyer seattle, soccer league..."
              className="focus-ring h-12 w-full rounded-md border border-ink/10 bg-mist pl-12 pr-4 text-sm font-medium text-ink"
            />
          </label>
          <select
            value={kind}
            onChange={(event) => setKind(event.target.value)}
            className="focus-ring h-12 rounded-md border border-ink/10 bg-mist px-4 text-sm font-semibold text-ink md:w-44"
          >
            <option value="all">All types</option>
            <option value="resource">Resources</option>
            <option value="business">Businesses</option>
            <option value="event">Events</option>
            <option value="job">Jobs</option>
          </select>
        </div>
        {!compact ? (
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="focus-ring h-11 rounded-md border border-ink/10 bg-mist px-3 text-sm font-semibold text-ink">
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <select value={city} onChange={(event) => setCity(event.target.value)} className="focus-ring h-11 rounded-md border border-ink/10 bg-mist px-3 text-sm font-semibold text-ink">
              <option value="">All cities</option>
              {cities.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <select value={state} onChange={(event) => setState(event.target.value)} className="focus-ring h-11 rounded-md border border-ink/10 bg-mist px-3 text-sm font-semibold text-ink">
              <option value="">All states</option>
              {states.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        ) : null}
      </div>
      {!compact ? (
        <div className="mt-4 flex items-center justify-between text-sm font-semibold text-ink/60">
          <span>{results.length} matching listings</span>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setKind("all");
              setCategory("");
              setCity("");
              setState("");
            }}
            className="text-cedar"
          >
            Reset filters
          </button>
        </div>
      ) : null}
      {!compact || query ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {results.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
