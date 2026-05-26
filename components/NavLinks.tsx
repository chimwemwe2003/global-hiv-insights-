"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const LINKS = [
  { href: "/", label: "Map" },
  { href: "/regions", label: "Regions" },
];

export function NavLinks() {
  const pathname = usePathname();
  const sp = useSearchParams();
  const qs = sp.toString();
  const suffix = qs ? `?${qs}` : "";

  return (
    <nav className="flex items-center gap-1">
      {LINKS.map((l) => {
        const active = pathname === l.href;
        return (
          <Link
            key={l.href}
            href={`${l.href}${suffix}`}
            className={`px-3 py-1.5 rounded text-sm ${
              active
                ? "bg-ahf-red text-white"
                : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
