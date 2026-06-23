import { ItemCard } from "@/components/item-card";
import { SearchPanel } from "@/components/search-panel";
import { directoryItems } from "@/lib/sample-data";

export default function ResourcesPage() {
  const resources = directoryItems.filter((item) => item.kind === "resource");

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold text-ink">Resource Directory</h1>
        <p className="mt-3 text-ink/70">Legal, immigration, tenant, worker, student, family, healthcare, mosque, emergency, and cultural resources for Arab communities.</p>
      </div>
      <SearchPanel />
      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {resources.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}
