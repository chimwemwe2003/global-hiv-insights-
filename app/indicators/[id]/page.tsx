import { notFound } from "next/navigation";
import { Leaderboard } from "@/components/Leaderboard";
import {
  INDICATORS,
  INDICATOR_IDS,
  isIndicator,
  type Indicator,
} from "@/lib/indicators";
import { getLatestByCountry, LATEST_YEAR } from "@/lib/data";

export function generateStaticParams() {
  return INDICATOR_IDS.map((id) => ({ id }));
}

export default function IndicatorPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { year?: string };
}) {
  if (!isIndicator(params.id)) notFound();
  const id = params.id as Indicator;
  const year = Number(searchParams.year) || LATEST_YEAR;
  const meta = INDICATORS[id];
  const rows = getLatestByCountry(id, year);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {meta.label} · {year}
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
          {meta.description}
        </p>
      </div>
      <Leaderboard rows={rows} indicator={id} />
    </div>
  );
}
