"use client";

import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { scaleSequential } from "d3-scale";
import { interpolateReds } from "d3-scale-chromatic";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { isoFromM49 } from "@/lib/iso";
import { INDICATORS, type Indicator } from "@/lib/indicators";

interface Props {
  values: Record<string, number>;
  indicator: Indicator;
  year: number;
}

export function WorldMap({ values, indicator, year }: Props) {
  const router = useRouter();
  const [hover, setHover] = useState<{
    iso: string;
    value: number | null;
    x: number;
    y: number;
  } | null>(null);

  const max = useMemo(() => {
    const vs = Object.values(values).filter((v) => Number.isFinite(v));
    return vs.length ? Math.max(...vs) : 1;
  }, [values]);

  const color = useMemo(
    () => scaleSequential(interpolateReds).domain([0, max || 1]),
    [max],
  );

  const meta = INDICATORS[indicator];

  return (
    <div className="relative w-full">
      <ComposableMap
        projection="geoEqualEarth"
        projectionConfig={{ scale: 165 }}
        className="w-full h-auto"
      >
        <Geographies geography="/data/world-110m.json">
          {({ geographies }) =>
            geographies.map((geo: any) => {
              const iso = isoFromM49(geo.id);
              const v = iso ? values[iso] : undefined;
              const fill = v != null ? (color(v) as string) : "#e5e7eb";
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={fill}
                  stroke="#fff"
                  strokeWidth={0.3}
                  onMouseEnter={(e) =>
                    setHover({
                      iso: iso ?? "",
                      value: v ?? null,
                      x: e.clientX,
                      y: e.clientY,
                    })
                  }
                  onMouseMove={(e) =>
                    setHover((h) =>
                      h ? { ...h, x: e.clientX, y: e.clientY } : h,
                    )
                  }
                  onMouseLeave={() => setHover(null)}
                  onClick={() => iso && router.push(`/country/${iso}`)}
                  style={{
                    default: { outline: "none" },
                    hover: { fill: "#1f2937", outline: "none", cursor: "pointer" },
                    pressed: { outline: "none" },
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>

      {hover && (
        <div
          className="pointer-events-none fixed z-50 rounded bg-neutral-900 text-white text-xs px-2 py-1.5 shadow-lg"
          style={{ left: hover.x + 12, top: hover.y + 12 }}
        >
          <div className="font-semibold">{hover.iso || "Unmapped"}</div>
          <div className="opacity-80">
            {meta.shortLabel} {year}:{" "}
            {hover.value == null ? "no data" : meta.format(hover.value)}
          </div>
        </div>
      )}

      <Legend max={max} indicator={indicator} />
    </div>
  );
}

function Legend({ max, indicator }: { max: number; indicator: Indicator }) {
  const meta = INDICATORS[indicator];
  const steps = 6;
  const swatches = Array.from({ length: steps }, (_, i) => {
    const t = i / (steps - 1);
    return { value: t * max, fill: interpolateReds(t) };
  });
  return (
    <div className="flex items-center gap-3 text-xs text-neutral-600 dark:text-neutral-400 px-2 mt-2">
      <span className="font-semibold">{meta.unit}</span>
      <div className="flex">
        {swatches.map((s, i) => (
          <div
            key={i}
            className="h-3 w-8"
            style={{ background: s.fill }}
            title={meta.format(s.value)}
          />
        ))}
      </div>
      <span>0</span>
      <span className="ml-auto">{meta.format(max)}</span>
    </div>
  );
}
