"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { INDICATORS, type Indicator } from "@/lib/indicators";

interface Props {
  indicator: Indicator;
  series: { year: number; value: number | null }[];
}

export function IndicatorLineChart({ indicator, series }: Props) {
  const meta = INDICATORS[indicator];
  const hasData = series.some((p) => p.value != null);

  return (
    <div className="rounded border border-neutral-200 dark:border-neutral-800 p-4 bg-white dark:bg-neutral-950">
      <div className="mb-2">
        <h3 className="font-semibold text-sm">{meta.label}</h3>
        <p className="text-xs text-neutral-500">{meta.unit}</p>
      </div>
      <div className="h-56">
        {!hasData ? (
          <div className="flex h-full items-center justify-center text-sm text-neutral-500">
            No data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={series} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="year" stroke="#6b7280" fontSize={11} />
              <YAxis
                stroke="#6b7280"
                fontSize={11}
                tickFormatter={(v) => meta.format(v)}
                width={64}
              />
              <Tooltip
                formatter={(v: number) => meta.format(v)}
                labelFormatter={(y) => `Year ${y}`}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke={meta.color}
                strokeWidth={2}
                dot={false}
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
