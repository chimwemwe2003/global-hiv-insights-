import raw from "@/public/data/indicators.json";
import type { Indicator } from "./indicators";
import { countriesIn, type WhoRegion } from "./regions";

export type IndicatorRecord = Partial<Record<Indicator, number | null>>;
export type CountryYears = Record<string, IndicatorRecord>;
export type Dataset = Record<string, CountryYears>;
export type CountryMeta = { iso: string; name: string };

interface DataFile {
  meta: {
    generatedAt: string;
    source: string;
    years: number[];
    countries: CountryMeta[];
  };
  data: Dataset;
}

const file = raw as unknown as DataFile;
export const DATA: Dataset = file.data;
export const YEARS: number[] = file.meta.years;
export const COUNTRIES: CountryMeta[] = file.meta.countries;
export const LATEST_YEAR: number = YEARS[YEARS.length - 1];
export const EARLIEST_YEAR: number = YEARS[0];

const NAME_BY_ISO = new Map(COUNTRIES.map((c) => [c.iso, c.name]));

export function countryName(iso: string): string {
  return NAME_BY_ISO.get(iso) ?? iso;
}

export function getValue(
  iso: string,
  year: number,
  ind: Indicator,
): number | null {
  const v = DATA?.[iso]?.[String(year)]?.[ind];
  return v == null ? null : v;
}

export function getCountrySeries(iso: string, ind: Indicator) {
  const country = DATA?.[iso];
  if (!country) return [] as { year: number; value: number | null }[];
  return Object.keys(country)
    .map(Number)
    .sort((a, b) => a - b)
    .map((y) => ({ year: y, value: country[String(y)]?.[ind] ?? null }));
}

export function getLatestByCountry(ind: Indicator, year: number) {
  return COUNTRIES.map(({ iso, name }) => ({
    iso,
    name,
    value: DATA?.[iso]?.[String(year)]?.[ind] ?? null,
  }));
}

export function getValuesMap(
  ind: Indicator,
  year: number,
): Record<string, number> {
  const out: Record<string, number> = {};
  for (const { iso } of COUNTRIES) {
    const v = DATA?.[iso]?.[String(year)]?.[ind];
    if (typeof v === "number" && !Number.isNaN(v)) out[iso] = v;
  }
  return out;
}

export function getRegionAggregate(
  region: WhoRegion,
  ind: Indicator,
  year: number,
): { mean: number | null; total: number | null; count: number } {
  const isos = countriesIn(region);
  const values: number[] = [];
  for (const iso of isos) {
    const v = DATA?.[iso]?.[String(year)]?.[ind];
    if (typeof v === "number" && !Number.isNaN(v)) values.push(v);
  }
  if (values.length === 0) return { mean: null, total: null, count: 0 };
  const total = values.reduce((a, b) => a + b, 0);
  return { mean: total / values.length, total, count: values.length };
}
