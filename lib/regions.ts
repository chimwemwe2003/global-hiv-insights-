export type WhoRegion = "AFR" | "AMR" | "EMR" | "EUR" | "SEAR" | "WPR";

export const REGION_LABEL: Record<WhoRegion, string> = {
  AFR: "Africa",
  AMR: "Americas",
  EMR: "Eastern Mediterranean",
  EUR: "Europe",
  SEAR: "South-East Asia",
  WPR: "Western Pacific",
};

// ISO-3 -> WHO region. Covers the major countries; unmapped countries
// will simply be omitted from region aggregates.
export const ISO_TO_REGION: Record<string, WhoRegion> = {
  // AFR
  AGO: "AFR", BDI: "AFR", BEN: "AFR", BFA: "AFR", BWA: "AFR", CAF: "AFR",
  CIV: "AFR", CMR: "AFR", COD: "AFR", COG: "AFR", COM: "AFR", CPV: "AFR",
  ERI: "AFR", ETH: "AFR", GAB: "AFR", GHA: "AFR", GIN: "AFR", GMB: "AFR",
  GNB: "AFR", GNQ: "AFR", KEN: "AFR", LBR: "AFR", LSO: "AFR", MDG: "AFR",
  MLI: "AFR", MOZ: "AFR", MRT: "AFR", MUS: "AFR", MWI: "AFR", NAM: "AFR",
  NER: "AFR", NGA: "AFR", RWA: "AFR", SEN: "AFR", SLE: "AFR", STP: "AFR",
  SWZ: "AFR", SYC: "AFR", TCD: "AFR", TGO: "AFR", TZA: "AFR", UGA: "AFR",
  ZAF: "AFR", ZMB: "AFR", ZWE: "AFR", SSD: "AFR",
  // AMR
  ATG: "AMR", ARG: "AMR", BHS: "AMR", BLZ: "AMR", BOL: "AMR", BRA: "AMR",
  BRB: "AMR", CAN: "AMR", CHL: "AMR", COL: "AMR", CRI: "AMR", CUB: "AMR",
  DMA: "AMR", DOM: "AMR", ECU: "AMR", GRD: "AMR", GTM: "AMR", GUY: "AMR",
  HND: "AMR", HTI: "AMR", JAM: "AMR", MEX: "AMR", NIC: "AMR", PAN: "AMR",
  PER: "AMR", PRY: "AMR", SLV: "AMR", SUR: "AMR", TTO: "AMR", URY: "AMR",
  USA: "AMR", VCT: "AMR", VEN: "AMR", KNA: "AMR", LCA: "AMR",
  // EMR
  AFG: "EMR", BHR: "EMR", DJI: "EMR", EGY: "EMR", IRN: "EMR", IRQ: "EMR",
  JOR: "EMR", KWT: "EMR", LBN: "EMR", LBY: "EMR", MAR: "EMR", OMN: "EMR",
  PAK: "EMR", PSE: "EMR", QAT: "EMR", SAU: "EMR", SDN: "EMR", SOM: "EMR",
  SYR: "EMR", TUN: "EMR", ARE: "EMR", YEM: "EMR",
  // EUR
  ALB: "EUR", AND: "EUR", ARM: "EUR", AUT: "EUR", AZE: "EUR", BEL: "EUR",
  BGR: "EUR", BIH: "EUR", BLR: "EUR", CHE: "EUR", CYP: "EUR", CZE: "EUR",
  DEU: "EUR", DNK: "EUR", ESP: "EUR", EST: "EUR", FIN: "EUR", FRA: "EUR",
  GBR: "EUR", GEO: "EUR", GRC: "EUR", HRV: "EUR", HUN: "EUR", IRL: "EUR",
  ISL: "EUR", ISR: "EUR", ITA: "EUR", KAZ: "EUR", KGZ: "EUR", LTU: "EUR",
  LUX: "EUR", LVA: "EUR", MCO: "EUR", MDA: "EUR", MKD: "EUR", MLT: "EUR",
  MNE: "EUR", NLD: "EUR", NOR: "EUR", POL: "EUR", PRT: "EUR", ROU: "EUR",
  RUS: "EUR", SMR: "EUR", SRB: "EUR", SVK: "EUR", SVN: "EUR", SWE: "EUR",
  TJK: "EUR", TKM: "EUR", TUR: "EUR", UKR: "EUR", UZB: "EUR",
  // SEAR
  BGD: "SEAR", BTN: "SEAR", IDN: "SEAR", IND: "SEAR", LKA: "SEAR",
  MDV: "SEAR", MMR: "SEAR", NPL: "SEAR", PRK: "SEAR", THA: "SEAR",
  TLS: "SEAR",
  // WPR
  AUS: "WPR", BRN: "WPR", CHN: "WPR", COK: "WPR", FJI: "WPR", FSM: "WPR",
  JPN: "WPR", KHM: "WPR", KIR: "WPR", KOR: "WPR", LAO: "WPR", MHL: "WPR",
  MNG: "WPR", MYS: "WPR", NIU: "WPR", NRU: "WPR", NZL: "WPR", PHL: "WPR",
  PLW: "WPR", PNG: "WPR", SGP: "WPR", SLB: "WPR", TON: "WPR", TUV: "WPR",
  VNM: "WPR", VUT: "WPR", WSM: "WPR",
};

export const REGION_IDS: WhoRegion[] = [
  "AFR",
  "AMR",
  "EMR",
  "EUR",
  "SEAR",
  "WPR",
];

export function regionOf(iso: string): WhoRegion | null {
  return ISO_TO_REGION[iso] ?? null;
}

export function countriesIn(region: WhoRegion): string[] {
  return Object.entries(ISO_TO_REGION)
    .filter(([, r]) => r === region)
    .map(([iso]) => iso);
}
