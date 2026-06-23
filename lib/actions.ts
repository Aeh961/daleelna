"use server";

import { submissionSchema } from "./validation";

export async function submitCommunityItem(_: unknown, formData: FormData) {
  const input = {
    type: formData.get("type"),
    title: formData.get("title"),
    description: formData.get("description"),
    category: formData.get("category"),
    city: formData.get("city"),
    state: formData.get("state"),
    website: formData.get("website"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    tags: formData.get("tags")
  };

  const result = submissionSchema.safeParse(input);
  if (!result.success) {
    return {
      ok: false,
      message: result.error.issues[0]?.message ?? "Please check the form and try again."
    };
  }

  return {
    ok: true,
    message: "Submission received. It will stay pending until a moderator approves it."
  };
}
