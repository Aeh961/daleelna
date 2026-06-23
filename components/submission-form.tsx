"use client";

import { useActionState } from "react";
import { Send } from "lucide-react";
import { submitCommunityItem } from "@/lib/actions";
import { categories } from "@/data/seed-content";
import type { ModerationSubmission } from "@/data/moderation";

const initialState = { ok: false, message: "" };

export function SubmissionForm({ initialValues, mode = "create" }: { initialValues?: ModerationSubmission; mode?: "create" | "edit" }) {
  const [state, action, pending] = useActionState(submitCommunityItem, initialState);

  return (
    <form action={action} className="grid gap-5 rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-ink">
          Type
          <select name="type" defaultValue={initialValues?.type ?? "resource"} className="focus-ring h-11 rounded-md border border-ink/10 bg-mist px-3 text-sm">
            <option value="resource">Resource</option>
            <option value="business">Business</option>
            <option value="event">Event</option>
            <option value="job">Job</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold text-ink">
          Category
          <select name="category" defaultValue={initialValues?.category ?? categories[0]} className="focus-ring h-11 rounded-md border border-ink/10 bg-mist px-3 text-sm">
            {categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-bold text-ink">
        Name or title
        <input name="title" required defaultValue={initialValues?.title} className="focus-ring h-11 rounded-md border border-ink/10 bg-mist px-3 text-sm" />
      </label>
      <label className="grid gap-2 text-sm font-bold text-ink">
        Description
        <textarea name="description" required rows={5} defaultValue={initialValues?.summary} className="focus-ring rounded-md border border-ink/10 bg-mist px-3 py-3 text-sm" />
      </label>
      <div className="grid gap-5 md:grid-cols-3">
        <label className="grid gap-2 text-sm font-bold text-ink">
          City
          <input name="city" required defaultValue={initialValues?.city} className="focus-ring h-11 rounded-md border border-ink/10 bg-mist px-3 text-sm" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-ink">
          State
          <select name="state" defaultValue={initialValues?.state ?? "WA"} className="focus-ring h-11 rounded-md border border-ink/10 bg-mist px-3 text-sm">
            <option value="WA">Washington</option>
            <option value="OR">Oregon</option>
            <option value="ID">Idaho</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold text-ink">
          Phone
          <input name="phone" className="focus-ring h-11 rounded-md border border-ink/10 bg-mist px-3 text-sm" />
        </label>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-ink">
          Website
          <input name="website" type="url" className="focus-ring h-11 rounded-md border border-ink/10 bg-mist px-3 text-sm" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-ink">
          Email
          <input name="email" type="email" defaultValue={initialValues?.contactEmail} className="focus-ring h-11 rounded-md border border-ink/10 bg-mist px-3 text-sm" />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-bold text-ink">
        Tags
        <input name="tags" placeholder="Arabic, halal, immigration, students" className="focus-ring h-11 rounded-md border border-ink/10 bg-mist px-3 text-sm" />
      </label>
      {state.message ? (
        <p className={state.ok ? "rounded-md bg-cedar/10 p-3 text-sm font-bold text-cedar" : "rounded-md bg-coral/10 p-3 text-sm font-bold text-coral"}>
          {state.message}
        </p>
      ) : null}
      <button disabled={pending} className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-md bg-cedar px-5 text-sm font-bold text-white disabled:opacity-60">
        <Send className="h-4 w-4" />
        {pending ? "Saving..." : mode === "edit" ? "Save Draft Changes" : "Submit for Review"}
      </button>
    </form>
  );
}
