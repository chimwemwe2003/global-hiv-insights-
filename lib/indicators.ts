export type Indicator =
  | "prevalence"
  | "new_infections"
  | "deaths"
  | "art_coverage";

export interface IndicatorMeta {
  id: Indicator;
  label: string;
  shortLabel: string;
  unit: string;
  format: (v: number) => string;
  color: string;
  description: string;
}

const fmtPercent = (v: number) =>
  v == null || Number.isNaN(v) ? "—" : `${v.toFixed(2)}%`;
const fmtCount = (v: number) =>
  v == null || Number.isNaN(v)
    ? "—"
    : v >= 1_000_000
      ? `${(v / 1_000_000).toFixed(2)}M`
      : v >= 1_000
        ? `${(v / 1_000).toFixed(1)}K`
        : `${v}`;

export const INDICATORS: Record<Indicator, IndicatorMeta> = {
  prevalence: {
    id: "prevalence",
    label: "Adult HIV prevalence (ages 15–49)",
    shortLabel: "Prevalence",
    unit: "% of adults 15–49",
    format: fmtPercent,
    color: "#ed1c24",
    description:
      "Percentage of people ages 15–49 who are infected with HIV. World Bank SH.DYN.AIDS.ZS.",
  },
  new_infections: {
    id: "new_infections",
    label: "New HIV infections",
    shortLabel: "New infections",
    unit: "people",
    format: fmtCount,
    color: "#f59e0b",
    description:
      "Estimated number of new HIV infections per year. World Bank SH.HIV.INCD.",
  },
  deaths: {
    id: "deaths",
    label: "AIDS-related deaths",
    shortLabel: "Deaths",
    unit: "people",
    format: fmtCount,
    color: "#7f1d1d",
    description:
      "Estimated AIDS-related deaths per year. World Bank SH.DYN.AIDS.DH.",
  },
  art_coverage: {
    id: "art_coverage",
    label: "ART coverage",
    shortLabel: "ART coverage",
    unit: "% of PLHIV on ART",
    format: fmtPercent,
    color: "#0ea5e9",
    description:
      "Percentage of people living with HIV who are on antiretroviral therapy. World Bank SH.HIV.ARTC.ZS.",
  },
};

export const INDICATOR_IDS: Indicator[] = [
  "prevalence",
  "new_infections",
  "deaths",
  "art_coverage",
];

export function isIndicator(s: string | null | undefined): s is Indicator {
  return !!s && (INDICATOR_IDS as string[]).includes(s);
}
