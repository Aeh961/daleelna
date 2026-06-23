import { ItemCard } from "@/components/item-card";
import { directoryItems } from "@/lib/sample-data";

export default function JobsPage() {
  const jobs = directoryItems.filter((item) => item.kind === "job");

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold text-ink">Community Job Board</h1>
        <p className="mt-3 text-ink/70">Jobs and internships from community-serving organizations, Arab-owned businesses, and partner employers.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {jobs.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}
