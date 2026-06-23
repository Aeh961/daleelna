import Link from "next/link";
import { AlertTriangle, CheckCircle2, Clock, FilePenLine, Mail, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/badge";
import { moderationSubmissions } from "@/data/moderation";

const statuses = {
  PENDING: { label: "Pending", tone: "gold" as const, icon: Clock },
  NEEDS_REVISION: { label: "Needs revision", tone: "coral" as const, icon: FilePenLine },
  APPROVED: { label: "Approved", tone: "green" as const, icon: CheckCircle2 },
  REJECTED: { label: "Rejected", tone: "neutral" as const, icon: AlertTriangle }
};

export default function ModerationPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-cedar">Admin Moderation</p>
          <h1 className="mt-2 text-3xl font-bold text-ink">Review community submissions</h1>
          <p className="mt-3 max-w-3xl text-ink/70">Approve trusted listings, request corrections, and keep unsafe or incomplete submissions out of public search.</p>
        </div>
        <Link href="/admin" className="rounded-md bg-ink px-4 py-2 text-sm font-bold text-white">Dashboard</Link>
      </div>
      <section className="grid gap-4 md:grid-cols-4">
        {["PENDING", "NEEDS_REVISION", "APPROVED", "REJECTED"].map((status) => (
          <div key={status} className="rounded-lg border border-ink/10 bg-white p-4">
            <p className="text-2xl font-bold text-ink">{moderationSubmissions.filter((item) => item.status === status).length}</p>
            <p className="mt-1 text-sm font-semibold text-ink/60">{statuses[status as keyof typeof statuses].label}</p>
          </div>
        ))}
      </section>
      <section className="mt-8 grid gap-4">
        {moderationSubmissions.map((submission) => {
          const status = statuses[submission.status];
          const Icon = status.icon;
          return (
            <article key={submission.id} className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <Badge tone={status.tone}><Icon className="mr-1 h-3.5 w-3.5" />{status.label}</Badge>
                    <Badge>{submission.type}</Badge>
                    <Badge tone={submission.risk === "high" ? "coral" : submission.risk === "medium" ? "gold" : "green"}>{submission.risk} risk</Badge>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-ink">{submission.title}</h2>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-ink/70">{submission.summary}</p>
                  {submission.requestedChanges ? <p className="mt-3 rounded-md bg-coral/10 p-3 text-sm font-semibold text-coral">{submission.requestedChanges}</p> : null}
                </div>
                <div className="min-w-72 rounded-md bg-mist p-4 text-sm text-ink/70">
                  <p><strong className="text-ink">Submitter:</strong> {submission.submitter}</p>
                  <p><strong className="text-ink">Category:</strong> {submission.category}</p>
                  <p><strong className="text-ink">Region:</strong> {submission.city}, {submission.state}</p>
                  <p className="flex items-center gap-1"><Mail className="h-4 w-4" /> {submission.contactEmail}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3 border-t border-ink/10 pt-4">
                <button className="rounded-md bg-cedar px-4 py-2 text-sm font-bold text-white"><ShieldCheck className="mr-2 inline h-4 w-4" />Approve</button>
                <button className="rounded-md bg-saffron px-4 py-2 text-sm font-bold text-ink">Request changes</button>
                <button className="rounded-md border border-ink/15 px-4 py-2 text-sm font-bold text-ink">Reject</button>
                <Link href={`/submit/edit/${submission.id}`} className="rounded-md border border-cedar/30 px-4 py-2 text-sm font-bold text-cedar">Edit draft</Link>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
