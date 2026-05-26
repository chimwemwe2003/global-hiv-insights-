# AHF Global HIV Insights

> Interactive dashboard for exploring global HIV/AIDS indicators — new infections, AIDS-related deaths, ART coverage, and adult prevalence — by country, region, and year.

**Live demo:** _add Vercel URL after deploy_

## Screenshots

| World map | Country detail | Regions |
| --- | --- | --- |
| _add screenshot_ | _add screenshot_ | _add screenshot_ |

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Recharts (line + bar charts)
- react-simple-maps + d3-scale + d3-scale-chromatic (choropleth)
- Data pre-processed into a static JSON, committed to the repo
- Deploy: Vercel

## Data source

Primary: [World Bank Health Indicators API](https://datatopics.worldbank.org/health/) — public, no auth required.

| Field            | World Bank code   | Description                              |
| ---------------- | ----------------- | ---------------------------------------- |
| `prevalence`     | `SH.DYN.AIDS.ZS`  | HIV prevalence, % of adults ages 15–49   |
| `new_infections` | `SH.HIV.INCD`     | New HIV infections per year (count)      |
| `deaths`         | `SH.DYN.AIDS.DH`  | AIDS-related deaths per year (count)     |
| `art_coverage`   | `SH.HIV.ARTC.ZS`  | ART coverage, % of PLHIV on therapy      |

Coverage: 153 countries, 1990–2024.

A UNAIDS slot is left in [scripts/build-data.mjs](scripts/build-data.mjs) — when you download AIDSinfo CSVs from [aidsinfo.unaids.org](https://aidsinfo.unaids.org), drop them into `scripts/unaids/` and finish the `mergeUnaidsCsv()` stub to merge UNAIDS values over the World Bank baseline.

## Why this project

AHF (AIDS Healthcare Foundation) works in 45+ countries to prevent new HIV infections and expand treatment. Making the underlying epidemiology browsable — at a glance, by country, by region — helps program planners and the public connect strategy to evidence. This dashboard pulls the same indicators AHF uses internally (prevalence, incidence, mortality, ART) into one shareable view, with a CSV export so anyone can take the data and reuse it.

## Local setup

```bash
npm install
npm run build:data     # fetches indicators.json from World Bank API
npm run dev            # http://localhost:3000
```

To deploy:

```bash
npm run build
npm run start
```

The data fetch only needs to run when you want to refresh the dataset; the resulting `public/data/indicators.json` is committed.

## Project structure

```
ahf-insights/
├── app/                          # Next.js routes
│   ├── layout.tsx                # global nav + filter bar
│   ├── page.tsx                  # world map (home)
│   ├── country/[iso]/page.tsx    # 4 line charts per country
│   ├── regions/page.tsx          # WHO region bar chart
│   ├── indicators/[id]/page.tsx  # country leaderboard
│   └── api/export/route.ts       # CSV export
├── components/                   # WorldMap, charts, FilterBar, etc.
├── lib/                          # data, indicators, regions, iso lookups
├── public/data/                  # indicators.json + world-110m.json
└── scripts/build-data.mjs        # World Bank fetch + UNAIDS slot
```

## Limitations

- Data refresh is manual (`npm run build:data`); there's no scheduled rebuild.
- The map uses an equal-earth projection chosen for visual clarity; country borders follow the world-atlas TopoJSON and are not a political statement.
- Region aggregates are simple country-level mean or sum and do not weight by population.
- Some small territories are present in the TopoJSON but not in the World Bank dataset, so they render in grey.
- Not affiliated with AHF; data attribution is to UNAIDS / the World Bank.

## License

MIT
