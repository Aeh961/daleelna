import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SubmissionForm } from "@/components/submission-form";
import { moderationSubmissions } from "@/data/moderation";

export default async function EditSubmissionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const submission = moderationSubmissions.find((item) => item.id === id);
  if (!submission) notFound();

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
      <section>
        <Link href="/admin/moderation" className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-cedar">
          <ArrowLeft className="h-4 w-4" />
          Back to moderation
        </Link>
        <h1 className="text-3xl font-bold text-ink">Edit Submission Draft</h1>
        <p className="mt-3 leading-7 text-ink/70">
          Update the draft details, then return it to the moderation queue. Version 2 keeps this flow ready for persistence through Prisma submissions.
        </p>
        <div className="mt-6 rounded-lg border border-ink/10 bg-white p-5 text-sm text-ink/70">
          <p><strong className="text-ink">Submission:</strong> {submission.title}</p>
          <p><strong className="text-ink">Status:</strong> {submission.status.replace("_", " ")}</p>
          <p><strong className="text-ink">Submitter:</strong> {submission.submitter}</p>
        </div>
      </section>
      <SubmissionForm initialValues={submission} mode="edit" />
    </main>
  );
}
