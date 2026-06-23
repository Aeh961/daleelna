import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Globe2, Mail, MapPin, Phone, Tags } from "lucide-react";
import { Badge } from "@/components/badge";
import { getDirectoryItemBySlug } from "@/lib/sample-data";

export function generateStaticParams() {
  return [];
}

export default async function ResourceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getDirectoryItemBySlug(slug);
  if (!item || item.kind !== "resource") notFound();

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/resources" className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-cedar">
        <ArrowLeft className="h-4 w-4" />
        Back to resources
      </Link>
      <article className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
        <div className="flex flex-wrap gap-2">
          <Badge tone="green">{item.category}</Badge>
          {item.isVerified ? <Badge tone="green"><CheckCircle2 className="mr-1 h-3.5 w-3.5" />Verified</Badge> : null}
          {item.isArabOwned ? <Badge tone="gold">Arab-owned</Badge> : null}
        </div>
        <h1 className="mt-5 text-4xl font-bold text-ink">{item.title}</h1>
        <p className="mt-4 text-lg leading-8 text-ink/72">{item.description}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Info icon={<MapPin className="h-5 w-5" />} label="Location" value={item.location ?? "Pacific Northwest"} />
          <Info icon={<Globe2 className="h-5 w-5" />} label="Website" value="Available after database connection" />
          <Info icon={<Phone className="h-5 w-5" />} label="Phone" value="Community verified contact pending" />
          <Info icon={<Mail className="h-5 w-5" />} label="Email" value="Contact through Daleelna moderation" />
        </div>
        <section className="mt-8 border-t border-ink/10 pt-6">
          <h2 className="flex items-center gap-2 text-xl font-bold text-ink">
            <Tags className="h-5 w-5" />
            Tags and Languages
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
            <Badge>Arabic</Badge>
            <Badge>English</Badge>
          </div>
        </section>
      </article>
    </main>
  );
}

function Info({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-md bg-mist p-4">
      <div className="flex items-center gap-2 text-sm font-bold text-cedar">
        {icon}
        {label}
      </div>
      <p className="mt-2 text-sm font-semibold text-ink/70">{value}</p>
    </div>
  );
}
