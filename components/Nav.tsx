"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/dataset-library", label: "Dataset Library" },
  { href: "/model-demo", label: "Model Demo" },
  { href: "/research", label: "Research" },
  { href: "/methodology", label: "Methodology" },
  { href: "/results", label: "Results" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-3.5"
      >
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-ink font-mono text-[11px] font-semibold text-paper">
            TS
          </span>
          <span className="font-semibold tracking-tight text-ink">TerraShift</span>
        </Link>
        <div className="-mx-2 flex flex-wrap items-center gap-x-1 gap-y-1 text-sm">
          {LINKS.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-2.5 py-1.5 transition-colors ${
                  active ? "bg-ink/[0.07] font-medium text-ink" : "text-ink/70 hover:bg-ink/[0.05] hover:text-ink"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <a
            href="https://github.com/Flotrpy/TerraShift"
            target="_blank"
            rel="noreferrer"
            className="ml-1 flex items-center gap-1 rounded-md border border-ink/20 px-2.5 py-1.5 text-ink transition-colors hover:border-ink/40"
          >
            GitHub <span aria-hidden>&#8599;</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
