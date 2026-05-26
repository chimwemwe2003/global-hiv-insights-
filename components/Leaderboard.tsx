"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { INDICATORS, type Indicator } from "@/lib/indicators";

interface Row {
  iso: string;
  name: string;
  value: number | null;
}

export function Leaderboard({
  rows,
  indicator,
}: {
  rows: Row[];
  indicator: Indicator;
}) {
  const [order, setOrder] = useState<"desc" | "asc">("desc");
  const meta = INDICATORS[indicator];

  type RowWithValue = { iso: string; name: string; value: number };
  const sorted = useMemo<RowWithValue[]>(() => {
    const withData = rows.filter(
      (r): r is RowWithValue => r.value != null,
    );
    withData.sort((a, b) =>
      order === "desc" ? b.value - a.value : a.value - b.value,
    );
    return withData;
  }, [rows, order]);

  return (
    <div className="rounded border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-neutral-200 dark:border-neutral-800 text-sm">
        <span className="font-semibold">{sorted.length} countries</span>
        <button
          onClick={() => setOrder((o) => (o === "desc" ? "asc" : "desc"))}
          className="text-xs uppercase tracking-wide text-neutral-500 hover:text-ahf-red"
        >
          Sort: {order === "desc" ? "highest first" : "lowest first"}
        </button>
      </div>
      <ol className="divide-y divide-neutral-200 dark:divide-neutral-800">
        {sorted.map((r, i) => (
          <li key={r.iso} className="flex items-center justify-between px-4 py-2 text-sm">
            <span className="flex items-center gap-3 min-w-0">
              <span className="font-mono tabular-nums text-xs text-neutral-500 w-6">
                {i + 1}
              </span>
              <Link
                href={`/country/${r.iso}`}
                className="truncate hover:text-ahf-red hover:underline"
              >
                {r.name}
              </Link>
            </span>
            <span className="font-mono tabular-nums">{meta.format(r.value)}</span>
          </li>
        ))}
        {sorted.length === 0 && (
          <li className="px-4 py-6 text-sm text-neutral-500 text-center">
            No data for this year.
          </li>
        )}
      </ol>
    </div>
  );
}
