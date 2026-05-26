import { NextRequest } from "next/server";
import { getLatestByCountry, LATEST_YEAR } from "@/lib/data";
import { INDICATORS, isIndicator, type Indicator } from "@/lib/indicators";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const indParam = searchParams.get("ind");
  const ind: Indicator = isIndicator(indParam) ? indParam : "prevalence";
  const year = Number(searchParams.get("year")) || LATEST_YEAR;
  const meta = INDICATORS[ind];

  const rows = getLatestByCountry(ind, year);
  const header = `iso3,country,year,indicator,value,unit`;
  const escape = (s: string) =>
    /[,"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  const body = rows
    .map(
      (r) =>
        `${r.iso},${escape(r.name)},${year},${ind},${r.value ?? ""},${escape(meta.unit)}`,
    )
    .join("\n");

  return new Response(`${header}\n${body}\n`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="ahf_${ind}_${year}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
