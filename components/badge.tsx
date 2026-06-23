import { cn } from "@/lib/utils";

export function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "green" | "gold" | "coral" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded px-2 py-1 text-xs font-semibold",
        tone === "neutral" && "bg-ink/8 text-ink/70",
        tone === "green" && "bg-cedar/10 text-cedar",
        tone === "gold" && "bg-saffron/15 text-ink",
        tone === "coral" && "bg-coral/10 text-coral"
      )}
    >
      {children}
    </span>
  );
}
