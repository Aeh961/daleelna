import { Activity, BriefcaseBusiness, CalendarDays, type LucideIcon, ShieldCheck, Store, Users } from "lucide-react";
import Link from "next/link";
import { directoryItems } from "@/lib/sample-data";

const stats = [
  { label: "Pending submissions", value: 12, icon: Activity },
  { label: "Active users", value: 248, icon: Users },
  { label: "Moderators", value: 4, icon: ShieldCheck },
  { label: "Monthly searches", value: 1394, icon: Activity }
];

const queues: Array<{ label: string; value: number; icon: LucideIcon }> = [
  { label: "Resource management", value: 0, icon: Activity },
  { label: "Business management", value: 0, icon: Store },
  { label: "Event management", value: 0, icon: CalendarDays },
  { label: "Job management", value: 0, icon: BriefcaseBusiness },
  { label: "User management", value: 248, icon: Users },
  { label: "Moderator management", value: 4, icon: ShieldCheck }
];

export default function AdminPage() {
  const resources = directoryItems.filter((item) => item.kind === "resource").length;
  const businesses = directoryItems.filter((item) => item.kind === "business").length;
  const events = directoryItems.filter((item) => item.kind === "event").length;
  const jobs = directoryItems.filter((item) => item.kind === "job").length;
  const queueValues = queues.map((queue) => ({
    ...queue,
    value:
      queue.label === "Resource management"
        ? resources
        : queue.label === "Business management"
          ? businesses
          : queue.label === "Event management"
            ? events
            : queue.label === "Job management"
              ? jobs
              : queue.value
  }));

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase text-cedar">Admin Dashboard</p>
        <h1 className="mt-2 text-3xl font-bold text-ink">Platform management</h1>
        <Link href="/admin/moderation" className="mt-4 inline-flex rounded-md bg-cedar px-4 py-2 text-sm font-bold text-white">
          Open moderation queue
        </Link>
      </div>
      <section className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-lg border border-ink/10 bg-white p-5">
              <Icon className="h-5 w-5 text-cedar" />
              <p className="mt-4 text-3xl font-bold text-ink">{stat.value}</p>
              <p className="mt-1 text-sm font-semibold text-ink/60">{stat.label}</p>
            </div>
          );
        })}
      </section>
      <section className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-lg border border-ink/10 bg-white p-6">
          <h2 className="text-xl font-bold text-ink">Management Queues</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {queueValues.map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-md bg-mist p-4">
                <Icon className="h-5 w-5 text-cedar" />
                <p className="mt-3 text-2xl font-bold text-ink">{value}</p>
                <p className="text-sm font-semibold text-ink/65">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-ink/10 bg-white p-6">
          <h2 className="text-xl font-bold text-ink">Analytics Overview</h2>
          <div className="mt-5 space-y-4 text-sm">
            {["arab grocery near bellevue", "immigration lawyer seattle", "arab soccer league", "software engineering jobs"].map((term, index) => (
              <div key={term}>
                <div className="flex justify-between font-semibold text-ink">
                  <span>{term}</span>
                  <span>{92 - index * 14}</span>
                </div>
                <div className="mt-2 h-2 rounded bg-mist">
                  <div className="h-2 rounded bg-cedar" style={{ width: `${92 - index * 14}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
