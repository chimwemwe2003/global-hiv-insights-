"use client";

import { useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";

export function AggToggle({
  value,
  label,
}: {
  value: "mean" | "total";
  label: string;
}) {
  const sp = useSearchParams();
  const pathname = usePathname();
  const current = sp.get("agg") === "total" ? "total" : "mean";
  const active = current === value;

  const next = new URLSearchParams(sp.toString());
  next.set("agg", value);

  return (
    <Link
      href={`${pathname}?${next.toString()}`}
      scroll={false}
      className={`px-3 py-1.5 rounded border text-xs uppercase tracking-wide ${
        active
          ? "border-ahf-red text-ahf-red"
          : "border-neutral-300 dark:border-neutral-700 text-neutral-500 hover:text-ahf-red"
      }`}
    >
      {label}
    </Link>
  );
}
