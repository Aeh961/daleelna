import { ItemCard } from "@/components/item-card";
import { directoryItems } from "@/lib/sample-data";

export default function EventsPage() {
  const events = directoryItems.filter((item) => item.kind === "event");

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold text-ink">Events</h1>
        <p className="mt-3 text-ink/70">Networking events, sports meetups, workshops, cultural gatherings, and community programs.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {events.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}
