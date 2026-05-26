"use client";

import { useSearchParams } from "next/navigation";
import { isIndicator } from "@/lib/indicators";
import { LATEST_YEAR } from "@/lib/data";

export function DownloadCsvButton() {
  const sp = useSearchParams();
  const ind = isIndicator(sp.get("ind")) ? sp.get("ind") : "prevalence";
  const year = Number(sp.get("year")) || LATEST_YEAR;
  const href = `/api/export?ind=${ind}&year=${year}`;
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded border border-neutral-300 dark:border-neutral-700 px-3 py-1.5 text-sm hover:border-ahf-red hover:text-ahf-red"
    >
      Download CSV
    </a>
  );
}
