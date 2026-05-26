import Link from "next/link";
import { Suspense } from "react";
import { WorldMap } from "@/components/WorldMap";
import { INDICATORS } from "@/lib/indicators";
import { getValuesMap, COUNTRIES, LATEST_YEAR } from "@/lib/data";
import { isIndicator } from "@/lib/indicators";

interface SearchParams {
  ind?: string;
  year?: string;
}

export default function Home({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const ind = isIndicator(searchParams.ind) ? searchParams.ind : "prevalence";
  const year = Number(searchParams.year) || LATEST_YEAR;
  const values = getValuesMap(ind, year);
  const covered = Object.keys(values).length;
  const meta = INDICATORS[ind];

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-semibold tracking-tight">
          {meta.label}, {year}
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
          {meta.description} Coverage: {covered} of {COUNTRIES.length} countries
          have data for this year.
        </p>
      </section>

      <Suspense fallback={<div className="h-96 animate-pulse bg-neutral-200 rounded" />}>
        <WorldMap values={values} indicator={ind} year={year} />
      </Suspense>

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500 mb-2">
          Browse by indicator
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.values(INDICATORS).map((m) => (
            <Link
              key={m.id}
              href={`/indicators/${m.id}?year=${year}`}
              className="rounded border border-neutral-200 dark:border-neutral-800 p-3 hover:border-ahf-red transition"
            >
              <div className="text-xs uppercase tracking-wide text-neutral-500">
                {m.shortLabel}
              </div>
              <div className="text-sm mt-1">{m.label}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
