import Link from "next/link";
import { CalendarDays, CheckCircle2, MapPin, Store, Tag } from "lucide-react";
import type { DirectoryItem, RankedDirectoryItem } from "@/lib/types";
import { Badge } from "./badge";

export function ItemCard({ item }: { item: DirectoryItem | RankedDirectoryItem }) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge tone={item.kind === "business" ? "gold" : item.kind === "job" ? "coral" : "green"}>{item.category}</Badge>
        {item.isVerified ? (
          <Badge tone="green">
            <CheckCircle2 className="mr-1 h-3.5 w-3.5" />
            Verified
          </Badge>
        ) : null}
        {item.isArabOwned ? <Badge tone="gold">Arab-owned</Badge> : null}
      </div>
      <h3 className="text-lg font-bold text-ink">
        <Link href={item.href}>{item.title}</Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink/70">{item.description}</p>
      <div className="mt-4 flex flex-wrap gap-3 text-sm text-ink/60">
        {item.location ? (
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {item.location}
          </span>
        ) : null}
        {item.startsAt ? (
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-4 w-4" />
            {new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(item.startsAt))}
          </span>
        ) : null}
        {item.company ? (
          <span className="inline-flex items-center gap-1">
            <Store className="h-4 w-4" />
            {item.company}
          </span>
        ) : null}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {item.tags.slice(0, 4).map((tag) => (
          <span key={tag} className="inline-flex items-center gap-1 rounded bg-mist px-2 py-1 text-xs font-semibold text-ink/65">
            <Tag className="h-3 w-3" />
            {tag}
          </span>
        ))}
      </div>
      {"score" in item ? (
        <div className="mt-4 border-t border-ink/10 pt-3 text-xs font-semibold text-ink/55">
          Match score {item.score} · {item.reasons.join(", ")}
        </div>
      ) : null}
    </article>
  );
}
