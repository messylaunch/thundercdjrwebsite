"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Bookmark, ExternalLink, X } from "lucide-react";
import { useGarage } from "@/lib/garage";
import { inventory } from "@/data/inventory";
import { filterVehicles, searchParamsToQuery } from "@/lib/inventory";

function timeAgo(iso: string): string {
  const then = new Date(iso).getTime();
  const diffMs = Math.max(Date.now() - then, 0);
  const minute = 60_000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const week = 7 * day;
  const month = 30 * day;
  const year = 365 * day;

  if (diffMs < minute) return "just now";
  if (diffMs < hour) {
    const n = Math.max(1, Math.round(diffMs / minute));
    return `${n} minute${n === 1 ? "" : "s"} ago`;
  }
  if (diffMs < day) {
    const n = Math.round(diffMs / hour);
    return `${n} hour${n === 1 ? "" : "s"} ago`;
  }
  if (diffMs < week) {
    const n = Math.round(diffMs / day);
    return `${n} day${n === 1 ? "" : "s"} ago`;
  }
  if (diffMs < month) {
    const n = Math.round(diffMs / week);
    return `${n} week${n === 1 ? "" : "s"} ago`;
  }
  if (diffMs < year) {
    const n = Math.round(diffMs / month);
    return `${n} month${n === 1 ? "" : "s"} ago`;
  }
  const n = Math.round(diffMs / year);
  return `${n} year${n === 1 ? "" : "s"} ago`;
}

export default function SavedSearchesSection() {
  const { savedSearches, removeSearch } = useGarage();

  const withCounts = useMemo(
    () =>
      savedSearches.map((search) => ({
        ...search,
        matchCount: filterVehicles(inventory, searchParamsToQuery(new URLSearchParams(search.query)))
          .length,
      })),
    [savedSearches],
  );

  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-center gap-2">
        <Bookmark className="h-5 w-5 text-charge" />
        <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-ink">
          Saved Searches
        </h2>
      </div>

      {withCounts.length === 0 ? (
        <p className="text-sm text-ink/60">
          Save a search from the Inventory page and we&rsquo;ll keep a live count of how many
          vehicles match it.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {withCounts.map((search) => (
            <div
              key={search.id}
              className="flex flex-col gap-3 rounded-2xl border-2 border-ink bg-paper p-5 shadow-pop-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex flex-col gap-1">
                <p className="font-display text-lg font-bold uppercase tracking-tight text-ink">
                  {search.name}
                </p>
                <p className="text-xs text-ink/50">Saved {timeAgo(search.createdAt)}</p>
                <p className="font-display text-sm font-semibold uppercase tracking-wide text-charge">
                  {search.matchCount === 0
                    ? "No vehicles match right now"
                    : `${search.matchCount} vehicle${search.matchCount === 1 ? "" : "s"} match right now`}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href={`/inventory?${search.query}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide text-paper transition-colors hover:bg-charge"
                >
                  View Results
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => removeSearch(search.id)}
                  aria-label={`Remove saved search ${search.name}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink text-ink hover:bg-fog"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
