// Fetches HIV indicators from the World Bank API and writes
// public/data/indicators.json.
//
// Indicators (World Bank codes):
//   prevalence       SH.DYN.AIDS.ZS   % of adults 15-49
//   new_infections   SH.HIV.INCD      count
//   deaths           SH.DYN.AIDS.DH   count
//   art_coverage     SH.HIV.ARTC.ZS   % of PLHIV
//
// TODO (UNAIDS slot): once an aidsinfo.unaids.org CSV is downloaded into
// scripts/unaids/*.csv, parse it inside `mergeUnaidsCsv()` below and merge
// over the World Bank values (UNAIDS has counts WB lacks, e.g. PLHIV total).

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "public", "data", "indicators.json");

const INDICATORS = [
  { key: "prevalence", code: "SH.DYN.AIDS.ZS" },
  { key: "new_infections", code: "SH.HIV.INCD" },
  { key: "deaths", code: "SH.DYN.AIDS.DH" },
  { key: "art_coverage", code: "SH.HIV.ARTC.ZS" },
];

const WB_BASE = "https://api.worldbank.org/v2/country/all/indicator";
const PER_PAGE = 20000;

// Aggregate "countries" the World Bank returns that we want to drop.
const AGGREGATE_IDS = new Set([
  "WLD", "HIC", "LIC", "LMC", "LMY", "MIC", "UMC", "OED", "PST", "ARB",
  "CSS", "EAP", "EAR", "EAS", "ECA", "ECS", "EMU", "EUU", "FCS", "HPC",
  "IBD", "IBT", "IDA", "IDB", "IDX", "LAC", "LCN", "LDC", "LTE", "MEA",
  "MIC", "MNA", "NAC", "OSS", "PRE", "PSS", "SAS", "SSA", "SSF", "SST",
  "TEA", "TEC", "TLA", "TMN", "TSA", "TSS", "AFE", "AFW", "INX", "CEB",
  "EUR",
]);

async function fetchIndicator(code) {
  const url = `${WB_BASE}/${code}?format=json&per_page=${PER_PAGE}`;
  process.stdout.write(`  fetching ${code}... `);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`World Bank ${code} -> HTTP ${res.status}`);
  const body = await res.json();
  // body[0] is metadata, body[1] is the rows.
  const rows = Array.isArray(body) ? body[1] : null;
  if (!rows) throw new Error(`World Bank ${code}: no rows`);
  console.log(`${rows.length} rows`);
  return rows;
}

async function mergeUnaidsCsv(/* dataset */) {
  // Slot for UNAIDS CSV merging. See scripts/unaids/README.md when present.
  // For now this is a no-op so the build succeeds without manual downloads.
  return;
}

function build(rowsByIndicator) {
  const data = {};
  const countryNames = new Map();
  const yearSet = new Set();

  for (const { key, rows } of rowsByIndicator) {
    for (const r of rows) {
      const iso = r.countryiso3code;
      if (!iso || iso.length !== 3) continue;
      if (AGGREGATE_IDS.has(iso)) continue;
      const year = Number(r.date);
      if (!Number.isFinite(year)) continue;
      const value = r.value;
      if (value == null) continue;

      if (!data[iso]) data[iso] = {};
      if (!data[iso][year]) data[iso][year] = {};
      data[iso][year][key] = typeof value === "number" ? value : Number(value);
      countryNames.set(iso, r.country?.value ?? iso);
      yearSet.add(year);
    }
  }

  const countries = [...countryNames.entries()]
    .map(([iso, name]) => ({ iso, name }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const years = [...yearSet].sort((a, b) => a - b);

  return {
    meta: {
      generatedAt: new Date().toISOString(),
      source:
        "World Bank Health Indicators API (SH.DYN.AIDS.ZS, SH.HIV.INCD, SH.DYN.AIDS.DH, SH.HIV.ARTC.ZS)",
      years,
      countries,
    },
    data,
  };
}

async function main() {
  console.log("Building indicators.json from World Bank API...");
  const rowsByIndicator = [];
  for (const { key, code } of INDICATORS) {
    const rows = await fetchIndicator(code);
    rowsByIndicator.push({ key, rows });
  }
  const dataset = build(rowsByIndicator);
  await mergeUnaidsCsv(dataset);

  await fs.mkdir(path.dirname(OUT), { recursive: true });
  await fs.writeFile(OUT, JSON.stringify(dataset));

  console.log(
    `Wrote ${OUT}`,
    `\n  countries: ${dataset.meta.countries.length}`,
    `\n  years:     ${dataset.meta.years[0]} – ${dataset.meta.years.at(-1)}`,
  );
}

main().catch((err) => {
  console.error("build-data failed:", err);
  process.exit(1);
});
