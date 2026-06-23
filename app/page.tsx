import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, CalendarDays, HandHeart, Search, Store } from "lucide-react";
import { ItemCard } from "@/components/item-card";
import { SearchPanel } from "@/components/search-panel";
import { featuredBusinesses, featuredResources, recentEvents, recentJobs } from "@/lib/sample-data";
import { categories } from "@/data/seed-content";

export default function HomePage() {
  return (
    <main>
      <section
        className="relative overflow-hidden bg-ink text-white"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(23,33,31,0.94) 0%, rgba(35,83,71,0.86) 42%, rgba(23,33,31,0.36) 100%), url('/daleelna-hero.png')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase text-white/70">Daleelna | دليلنا</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
              Daleelna — Your Arab Community Guide in the Pacific Northwest
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78">
              Discover trusted resources, Arab-owned businesses, events, jobs, legal support, family services, and community networks across Washington, Oregon, and Idaho.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/submit" className="focus-ring inline-flex items-center gap-2 rounded-md bg-saffron px-5 py-3 text-sm font-bold text-ink">
                Submit a Resource
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/resources" className="focus-ring inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-3 text-sm font-bold text-white">
                Browse Directory
              </Link>
            </div>
          </div>
          <div className="rounded-lg bg-white/95 p-5 text-ink shadow-soft">
            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-cedar">
              <Search className="h-5 w-5" />
              Intelligent community search
            </div>
            <SearchPanel compact />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            ["21", "Seed categories"],
            ["3", "Initial states"],
            ["4", "Approval roles"],
            ["0", "Paid AI tokens"]
          ].map(([value, label]) => (
            <div key={label} className="border-l-4 border-cedar bg-white p-5">
              <p className="text-3xl font-bold text-ink">{value}</p>
              <p className="mt-1 text-sm font-semibold text-ink/60">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-ink">Popular Categories</h2>
            <Link href="/resources" className="text-sm font-bold text-cedar">View all</Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories.slice(0, 12).map((category) => (
              <Link key={category} href={`/resources?category=${encodeURIComponent(category)}`} className="rounded-md border border-ink/10 bg-mist px-4 py-3 text-sm font-bold text-ink hover:border-cedar">
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FeatureBand title="Featured Resources" href="/resources" icon={<HandHeart className="h-5 w-5" />} items={featuredResources} />
      <FeatureBand title="Featured Businesses" href="/businesses" icon={<Store className="h-5 w-5" />} items={featuredBusinesses} />
      <FeatureBand title="Recent Events" href="/events" icon={<CalendarDays className="h-5 w-5" />} items={recentEvents} />
      <FeatureBand title="Recent Jobs" href="/jobs" icon={<BriefcaseBusiness className="h-5 w-5" />} items={recentJobs} />
    </main>
  );
}

function FeatureBand({ title, href, icon, items }: { title: string; href: string; icon: React.ReactNode; items: typeof featuredResources }) {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-ink">
            {icon}
            {title}
          </h2>
          <Link href={href} className="text-sm font-bold text-cedar">View all</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
