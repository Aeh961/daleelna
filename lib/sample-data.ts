import { seedBusinesses, seedEvents, seedJobs, seedResources } from "@/data/seed-content";
import type { DirectoryCollections, DirectoryItem } from "./types";

export const directoryItems: DirectoryItem[] = [
  ...seedResources.map((item) => ({
    id: item.slug,
    kind: "resource" as const,
    title: item.name,
    description: item.description,
    category: item.category,
    tags: item.tags,
    city: item.city,
    state: item.state,
    location: `${item.city}, ${item.state}`,
    href: `/resources/${item.slug}`,
    isArabOwned: item.isArabOwned,
    isVerified: item.isVerified
  })),
  ...seedBusinesses.map((item) => ({
    id: item.slug,
    kind: "business" as const,
    title: item.name,
    description: item.description,
    category: item.category,
    tags: item.tags,
    city: item.city,
    state: item.state,
    location: `${item.city}, ${item.state}`,
    href: "/businesses",
    isArabOwned: item.isArabOwned,
    isVerified: item.isVerified
  })),
  ...seedEvents.map((item) => ({
    id: item.slug,
    kind: "event" as const,
    title: item.title,
    description: item.description,
    category: item.category,
    tags: item.tags,
    city: item.city,
    state: item.state,
    location: item.location,
    href: "/events",
    startsAt: item.startsAt
  })),
  ...seedJobs.map((item) => ({
    id: item.slug,
    kind: "job" as const,
    title: item.title,
    description: item.description,
    category: "Job Postings",
    tags: item.tags,
    location: item.location,
    href: "/jobs",
    company: item.company,
    remoteStatus: item.remoteStatus
  }))
];

export const featuredResources = directoryItems.filter((item) => item.kind === "resource").slice(0, 3);
export const featuredBusinesses = directoryItems.filter((item) => item.kind === "business").slice(0, 3);
export const recentEvents = directoryItems.filter((item) => item.kind === "event").slice(0, 3);
export const recentJobs = directoryItems.filter((item) => item.kind === "job").slice(0, 3);

export const collections: DirectoryCollections = {
  resources: directoryItems.filter((item) => item.kind === "resource"),
  businesses: directoryItems.filter((item) => item.kind === "business"),
  events: directoryItems.filter((item) => item.kind === "event"),
  jobs: directoryItems.filter((item) => item.kind === "job")
};

export const cities = Array.from(new Set(directoryItems.map((item) => item.city).filter(Boolean))).sort() as string[];
export const states = Array.from(new Set(directoryItems.map((item) => item.state).filter(Boolean))).sort() as string[];

export function getDirectoryItemBySlug(slug: string) {
  return directoryItems.find((item) => item.id === slug);
}
