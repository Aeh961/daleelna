export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const dictionaries = {
  en: {
    submit: "Submit a Resource",
    resources: "Resources",
    businesses: "Businesses",
    events: "Events",
    jobs: "Jobs"
  },
  ar: {
    submit: "أضف موردا",
    resources: "الموارد",
    businesses: "الأعمال",
    events: "الفعاليات",
    jobs: "الوظائف"
  }
} satisfies Record<Locale, Record<string, string>>;
