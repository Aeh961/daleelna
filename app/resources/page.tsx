import { SearchPanel } from "@/components/search-panel";

export default function ResourcesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold text-ink">Resource Directory</h1>
        <p className="mt-3 text-ink/70">Legal, immigration, tenant, worker, student, family, healthcare, mosque, emergency, and cultural resources for Arab communities.</p>
      </div>
      <SearchPanel />
    </main>
  );
}
