import type { Metadata } from "next";
import Link from "next/link";
import { LanguageToggle } from "@/components/language-toggle";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daleelna | Arab Community Guide in the Pacific Northwest",
  description: "A trusted resource hub for Arab communities across Washington, Oregon, and Idaho."
};

const navItems = [
  { href: "/resources", label: "Resources" },
  { href: "/businesses", label: "Businesses" },
  { href: "/events", label: "Events" },
  { href: "/jobs", label: "Jobs" },
  { href: "/submit", label: "Submit" }
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-ink/10 bg-white/85 backdrop-blur">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-cedar">Daleelna</span>
              <span className="hidden text-sm font-semibold text-olive sm:inline">دليلنا</span>
            </Link>
            <div className="hidden items-center gap-6 md:flex">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="text-sm font-semibold text-ink/75 hover:text-cedar">
                  {item.label}
                </Link>
              ))}
              <Link href="/admin" className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white">
                Admin
              </Link>
              <LanguageToggle />
            </div>
          </nav>
        </header>
        {children}
        <footer className="border-t border-ink/10 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-ink/65 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <p>Daleelna connects Arab communities across the Pacific Northwest.</p>
            <p>Built for Washington, Oregon, and Idaho. Ready for mobile APIs.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
