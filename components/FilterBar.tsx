"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useTransition } from "react";
import { INDICATORS, INDICATOR_IDS, isIndicator } from "@/lib/indicators";
import { YEARS, LATEST_YEAR } from "@/lib/data";

export interface FilterState {
  ind: keyof typeof INDICATORS;
  year: number;
}

export function useFilterState(): FilterState {
  const sp = useSearchParams();
  const indParam = sp.get("ind");
  const ind = isIndicator(indParam) ? indParam : "prevalence";
  const yearParam = Number(sp.get("year"));
  const year =
    Number.isFinite(yearParam) && YEARS.includes(yearParam)
      ? yearParam
      : LATEST_YEAR;
  return { ind, year };
}

export function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [, startTransition] = useTransition();

  const ind = isIndicator(sp.get("ind")) ? (sp.get("ind") as any) : "prevalence";
  const year = Number(sp.get("year")) || LATEST_YEAR;

  const update = useCallback(
    (patch: Partial<{ ind: string; year: number }>) => {
      const next = new URLSearchParams(sp.toString());
      if (patch.ind != null) next.set("ind", patch.ind);
      if (patch.year != null) next.set("year", String(patch.year));
      startTransition(() => {
        router.replace(`${pathname}?${next.toString()}`, { scroll: false });
      });
    },
    [router, pathname, sp],
  );

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6 border-b border-neutral-200 dark:border-neutral-800 px-4 md:px-6 py-3 bg-white/80 dark:bg-neutral-950/80 backdrop-blur sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <label className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Indicator
        </label>
        <select
          value={ind}
          onChange={(e) => update({ ind: e.target.value })}
          className="rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-2 py-1.5 text-sm"
        >
          {INDICATOR_IDS.map((id) => (
            <option key={id} value={id}>
              {INDICATORS[id].shortLabel}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-1 items-center gap-3">
        <label className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Year
        </label>
        <input
          type="range"
          min={YEARS[0]}
          max={YEARS[YEARS.length - 1]}
          step={1}
          value={year}
          onChange={(e) => update({ year: Number(e.target.value) })}
          className="flex-1 accent-ahf-red"
        />
        <span className="w-12 text-right text-sm font-mono tabular-nums">
          {year}
        </span>
      </div>
    </div>
  );
}
