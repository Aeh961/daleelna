import { ItemCard } from "@/components/item-card";
import { directoryItems } from "@/lib/sample-data";

export default function BusinessesPage() {
  const businesses = directoryItems.filter((item) => item.kind === "business");

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold text-ink">Business Directory</h1>
        <p className="mt-3 text-ink/70">Find Arab-owned and community-serving restaurants, groceries, services, studios, and small businesses.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {businesses.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}
