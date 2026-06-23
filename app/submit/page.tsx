import { SubmissionForm } from "@/components/submission-form";

export default function SubmitPage() {
  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
      <section>
        <h1 className="text-3xl font-bold text-ink">Submit a Resource</h1>
        <p className="mt-3 leading-7 text-ink/70">
          Registered community members can submit resources, events, jobs, and businesses. Every submission enters a pending queue for moderator review before it appears publicly.
        </p>
        <div className="mt-6 space-y-3 rounded-lg border border-ink/10 bg-white p-5 text-sm text-ink/70">
          <p><strong className="text-ink">Pending:</strong> received and waiting for review.</p>
          <p><strong className="text-ink">Needs revision:</strong> moderator requested more detail.</p>
          <p><strong className="text-ink">Approved:</strong> visible in public search and directories.</p>
        </div>
      </section>
      <SubmissionForm />
    </main>
  );
}
