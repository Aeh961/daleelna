import { z } from "zod";

export const submissionSchema = z.object({
  type: z.enum(["resource", "business", "event", "job"]),
  title: z.string().min(3).max(120),
  description: z.string().min(20).max(1200),
  category: z.string().min(2),
  city: z.string().min(2).max(80),
  state: z.enum(["WA", "OR", "ID"]),
  website: z.string().url().optional().or(z.literal("")),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().max(40).optional().or(z.literal("")),
  tags: z.string().max(240).optional()
});

export type SubmissionInput = z.infer<typeof submissionSchema>;
