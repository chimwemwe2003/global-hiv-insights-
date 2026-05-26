"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import { INDICATORS, type Indicator } from "@/lib/indicators";

interface Row {
  region: string;
  label: string;
  value: number | null;
  count: number;
}

export function RegionBarChart({
  data,
  indicator,
  aggregate,
}: {
  data: Row[];
  indicator: Indicator;
  aggregate: "mean" | "total";
}) {
  const meta = INDICATORS[indicator];
  return (
    <div className="rounded border border-neutral-200 dark:border-neutral-800 p-4 bg-white dark:bg-neutral-950">
      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 24, left: 12, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="label" stroke="#6b7280" fontSize={12} />
            <YAxis
              stroke="#6b7280"
              fontSize={11}
              tickFormatter={(v) => meta.format(v)}
              width={72}
            />
            <Tooltip
              formatter={(v: number) => meta.format(v)}
              labelFormatter={(l) => `${l} (${aggregate})`}
            />
            <Bar dataKey="value" fill={meta.color} radius={[4, 4, 0, 0]}>
              <LabelList
                dataKey="value"
                position="top"
                formatter={(v: number) =>
                  v == null ? "" : meta.format(v as number)
                }
                fontSize={11}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
