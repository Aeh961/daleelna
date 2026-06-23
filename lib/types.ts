export type DirectoryKind = "resource" | "business" | "event" | "job";

export type DirectoryItem = {
  id: string;
  kind: DirectoryKind;
  title: string;
  description: string;
  category: string;
  tags: string[];
  city?: string;
  state?: string;
  location?: string;
  href: string;
  isArabOwned?: boolean;
  isVerified?: boolean;
  startsAt?: string;
  company?: string;
  remoteStatus?: string;
};

export type SearchFilters = {
  query?: string;
  category?: string;
  city?: string;
  state?: string;
  kind?: DirectoryKind | "all";
};

export type RankedDirectoryItem = DirectoryItem & {
  score: number;
  reasons: string[];
};

export type DirectoryCollections = {
  resources: DirectoryItem[];
  businesses: DirectoryItem[];
  events: DirectoryItem[];
  jobs: DirectoryItem[];
};
