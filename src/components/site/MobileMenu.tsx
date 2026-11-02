"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type NavLink = { label: string; href: string };

export function MobileMenu({
  links,
  action,
  labels,
}: {
  links: NavLink[];
  action: { label: string; href: string };
  labels: { open: string; close: string };
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? labels.close : labels.open}
        className="flex h-6 w-6 items-center justify-center rounded-lg text-soft-white"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="none">
          {open ? (
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M4 8h16M4 16h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          )}
        </svg>
      </button>

      {open ? (
        <div className="fixed inset-x-0 top-0 z-50 bg-pure-black px-4 py-3">
          <div className="flex items-center justify-between">
            <span className="text-small text-silver">{labels.open}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={labels.close}
              className="flex h-6 w-6 items-center justify-center rounded-lg text-soft-white"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="none">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <nav className="mt-3 flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg bg-deep-black px-3 py-3 text-title font-semibold text-soft-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href={action.href}
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-innovation-orange px-3 py-2 text-body font-semibold text-pure-black"
          >
            {action.label}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
