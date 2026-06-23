"use client";

import { Languages } from "lucide-react";
import { useEffect, useState } from "react";

export function LanguageToggle() {
  const [locale, setLocale] = useState<"en" | "ar">("en");

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem("daleelna-locale", locale);
  }, [locale]);

  useEffect(() => {
    const saved = window.localStorage.getItem("daleelna-locale");
    if (saved === "ar" || saved === "en") setLocale(saved);
  }, []);

  return (
    <button
      type="button"
      onClick={() => setLocale((current) => (current === "en" ? "ar" : "en"))}
      className="focus-ring inline-flex items-center gap-2 rounded-md border border-ink/10 bg-white px-3 py-2 text-sm font-bold text-ink"
      aria-label="Toggle English and Arabic"
    >
      <Languages className="h-4 w-4" />
      {locale === "en" ? "EN" : "AR"}
    </button>
  );
}
