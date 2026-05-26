import { RegionBarChart } from "@/components/RegionBarChart";
import { AggToggle } from "@/components/AggToggle";
import { REGION_IDS, REGION_LABEL } from "@/lib/regions";
import { INDICATORS, isIndicator } from "@/lib/indicators";
import { getRegionAggregate, LATEST_YEAR } from "@/lib/data";

interface SearchParams {
  ind?: string;
  year?: string;
  agg?: string;
}

export default function RegionsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const ind = isIndicator(searchParams.ind) ? searchParams.ind : "prevalence";
  const year = Number(searchParams.year) || LATEST_YEAR;
  const aggregate: "mean" | "total" =
    searchParams.agg === "total" ? "total" : "mean";
  const meta = INDICATORS[ind];

  const rows = REGION_IDS.map((r) => {
    const agg = getRegionAggregate(r, ind, year);
    return {
      region: r,
      label: REGION_LABEL[r],
      value: aggregate === "mean" ? agg.mean : agg.total,
      count: agg.count,
    };
  }).sort((a, b) => (b.value ?? -Infinity) - (a.value ?? -Infinity));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            WHO regions · {meta.label}
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
            {year} · aggregated by {aggregate === "mean" ? "country mean" : "sum across countries"}
          </p>
        </div>
        <div className="flex gap-2 text-sm">
          <AggToggle value="mean" label="Mean" />
          <AggToggle value="total" label="Total" />
        </div>
      </div>
      <RegionBarChart data={rows} indicator={ind} aggregate={aggregate} />
      <div className="text-xs text-neutral-500">
        Aggregations include only countries with non-null values for the
        selected year. Region membership follows WHO regional offices.
      </div>
    </div>
  );
}
