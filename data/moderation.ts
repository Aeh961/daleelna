export type ModerationStatus = "PENDING" | "NEEDS_REVISION" | "APPROVED" | "REJECTED";

export type ModerationSubmission = {
  id: string;
  type: "resource" | "business" | "event" | "job";
  title: string;
  submitter: string;
  category: string;
  city: string;
  state: "WA" | "OR" | "ID";
  status: ModerationStatus;
  risk: "low" | "medium" | "high";
  updatedAt: string;
  summary: string;
  requestedChanges?: string;
  contactEmail: string;
};

export const moderationSubmissions: ModerationSubmission[] = [
  {
    id: "sub-1001",
    type: "resource",
    title: "Kirkland Arabic Legal Intake Night",
    submitter: "Maya H.",
    category: "Legal Resources",
    city: "Kirkland",
    state: "WA",
    status: "PENDING",
    risk: "medium",
    updatedAt: "2026-06-21T17:30:00.000Z",
    summary: "Monthly legal intake event seeking listing approval for immigration and tenant referrals.",
    contactEmail: "maya@example.org"
  },
  {
    id: "sub-1002",
    type: "business",
    title: "Tacoma Levant Catering",
    submitter: "Omar A.",
    category: "Arab-Owned Businesses",
    city: "Tacoma",
    state: "WA",
    status: "NEEDS_REVISION",
    risk: "low",
    updatedAt: "2026-06-20T23:15:00.000Z",
    summary: "Arab-owned catering business with halal menus and family event packages.",
    requestedChanges: "Add a working website or public social profile before approval.",
    contactEmail: "omar@example.com"
  },
  {
    id: "sub-1003",
    type: "event",
    title: "Beaverton Student Career Circle",
    submitter: "Lina S.",
    category: "Student Resources",
    city: "Beaverton",
    state: "OR",
    status: "PENDING",
    risk: "low",
    updatedAt: "2026-06-19T19:45:00.000Z",
    summary: "Career prep meetup for Arab college students and new graduates.",
    contactEmail: "lina@example.edu"
  },
  {
    id: "sub-1004",
    type: "job",
    title: "Arabic Family Advocate",
    submitter: "Community Hiring Desk",
    category: "Job Postings",
    city: "Everett",
    state: "WA",
    status: "PENDING",
    risk: "high",
    updatedAt: "2026-06-18T15:05:00.000Z",
    summary: "Family advocacy position requiring Arabic fluency and crisis response experience.",
    contactEmail: "jobs@example.org"
  }
];
