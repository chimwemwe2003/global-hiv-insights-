import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FilterBar } from "@/components/FilterBar";
import { NavLinks } from "@/components/NavLinks";
import { DownloadCsvButton } from "@/components/DownloadCsvButton";

export const metadata: Metadata = {
  title: "AHF Global HIV Insights",
  description:
    "Interactive dashboard for exploring global HIV/AIDS indicators by country, region, and year.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 antialiased">
        <header className="border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
          <div className="mx-auto max-w-7xl flex items-center justify-between px-4 md:px-6 py-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="inline-block h-6 w-1.5 bg-ahf-red rounded" />
              <span className="font-semibold tracking-tight">
                AHF Global HIV Insights
              </span>
            </Link>
            <Suspense fallback={null}>
              <div className="flex items-center gap-3">
                <NavLinks />
                <DownloadCsvButton />
              </div>
            </Suspense>
          </div>
          <Suspense fallback={null}>
            <div className="mx-auto max-w-7xl">
              <FilterBar />
            </div>
          </Suspense>
        </header>
        <main className="mx-auto max-w-7xl px-4 md:px-6 py-6">{children}</main>
        <footer className="mx-auto max-w-7xl px-4 md:px-6 py-6 text-xs text-neutral-500">
          Data: World Bank Health Indicators API. Map: Natural Earth via
          world-atlas. Not affiliated with AHF.
        </footer>
      </body>
    </html>
  );
}
