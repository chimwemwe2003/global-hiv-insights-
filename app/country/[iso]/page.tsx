import { notFound } from "next/navigation";
import Link from "next/link";
import { IndicatorLineChart } from "@/components/IndicatorLineChart";
import { INDICATORS, INDICATOR_IDS } from "@/lib/indicators";
import {
  countryName,
  getCountrySeries,
  getValue,
  COUNTRIES,
  LATEST_YEAR,
} from "@/lib/data";
import { regionOf } from "@/lib/regions";
import { REGION_LABEL } from "@/lib/regions";

interface Params {
  iso: string;
}

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ iso: c.iso }));
}

export default function CountryPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: { year?: string };
}) {
  const iso = params.iso.toUpperCase();
  const name = countryName(iso);
  if (!COUNTRIES.some((c) => c.iso === iso)) notFound();

  const year = Number(searchParams.year) || LATEST_YEAR;
  const region = regionOf(iso);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/"
          className="text-xs uppercase tracking-wide text-neutral-500 hover:text-ahf-red"
        >
          ← Back to map
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight mt-2">{name}</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {iso}
          {region ? ` · ${REGION_LABEL[region]}` : ""}
        </p>
      </div>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {INDICATOR_IDS.map((id) => {
          const v = getValue(iso, year, id);
          return (
            <div
              key={id}
              className="rounded border border-neutral-200 dark:border-neutral-800 p-3 bg-white dark:bg-neutral-950"
            >
              <div className="text-xs uppercase tracking-wide text-neutral-500">
                {INDICATORS[id].shortLabel} · {year}
              </div>
              <div className="text-xl font-semibold mt-1">
                {v == null ? "—" : INDICATORS[id].format(v)}
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {INDICATOR_IDS.map((id) => (
          <IndicatorLineChart
            key={id}
            indicator={id}
            series={getCountrySeries(iso, id)}
          />
        ))}
      </section>
    </div>
  );
}
