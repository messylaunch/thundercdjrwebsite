"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Bookmark, Check, Frown, Search, SlidersHorizontal, X } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import VehicleCard from "@/components/VehicleCard";
import { useGarage } from "@/lib/garage";
import { inventory } from "@/data/inventory";
import {
  activeFilterCount,
  filterVehicles,
  getFilterOptions,
  queryToString,
  searchParamsToQuery,
  type InventoryQuery,
  type SortKey,
} from "@/lib/inventory";
import FilterPanel from "./FilterPanel";
import ActiveFilterChips from "./ActiveFilterChips";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "year-desc", label: "Newest Year" },
  { value: "mileage-asc", label: "Lowest Mileage" },
];

const FILTER_OPTIONS = getFilterOptions(inventory);

export default function InventoryClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParamsToQuery(searchParams);
  const results = filterVehicles(inventory, query);
  const activeCount = activeFilterCount(query);

  // Optimistic "next intended query" so several quick edits (two checkbox
  // clicks, or a debounced text commit landing mid-navigation) always merge
  // against the latest requested state rather than a stale render's props.
  const pendingQueryRef = useRef<InventoryQuery>(query);
  useEffect(() => {
    pendingQueryRef.current = query;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const updateQuery = useCallback(
    (partial: Partial<InventoryQuery>) => {
      const next: InventoryQuery = { ...pendingQueryRef.current, ...partial };
      pendingQueryRef.current = next;
      const qs = queryToString(next);
      router.replace(qs ? `/inventory?${qs}` : "/inventory", { scroll: false });
    },
    [router],
  );

  const handleClearAll = useCallback(() => {
    updateQuery({
      search: "",
      makes: [],
      bodyStyles: [],
      conditions: [],
      drivetrains: [],
      minPrice: null,
      maxPrice: null,
      minYear: null,
      maxYear: null,
      maxMileage: null,
    });
  }, [updateQuery]);

  // --- Hero search box: local draft, debounced commit ---------------------
  const [searchDraft, setSearchDraft] = useState(query.search);
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    setSearchDraft(query.search);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.search]);
  useEffect(() => {
    return () => {
      if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    };
  }, []);
  const handleSearchChange = (value: string) => {
    setSearchDraft(value);
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    searchTimerRef.current = setTimeout(() => updateQuery({ search: value }), 300);
  };

  // --- Mobile filter drawer -------------------------------------------------
  const [filtersOpen, setFiltersOpen] = useState(false);

  // --- Save this search ------------------------------------------------------
  const { saveSearch } = useGarage();
  const [savingSearch, setSavingSearch] = useState(false);
  const [searchName, setSearchName] = useState("");
  const [savedConfirmation, setSavedConfirmation] = useState(false);
  const confirmationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    return () => {
      if (confirmationTimerRef.current) clearTimeout(confirmationTimerRef.current);
    };
  }, []);
  const handleSaveSearch = () => {
    const name = searchName.trim() || "My Search";
    saveSearch(name, queryToString(query));
    setSavingSearch(false);
    setSearchName("");
    setSavedConfirmation(true);
    if (confirmationTimerRef.current) clearTimeout(confirmationTimerRef.current);
    confirmationTimerRef.current = setTimeout(() => setSavedConfirmation(false), 3000);
  };

  return (
    <>
      <section className="border-b-2 border-ink bg-storm text-paper">
        <Container className="flex flex-col gap-6 py-12 sm:py-16">
          <SectionHeading
            eyebrow="Inventory"
            title="Find Your Next Ride"
            description="Every new, used, and certified Chrysler, Dodge, Jeep, and Ram rig on our lot in Riverbend &mdash; real prices, no games."
            tone="light"
          />
          <div className="relative max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40" />
            <input
              type="search"
              value={searchDraft}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by make, model, trim, or feature..."
              aria-label="Search inventory"
              className="w-full rounded-full border-2 border-ink bg-paper py-3.5 pl-12 pr-4 text-sm font-medium text-ink shadow-pop placeholder:text-ink/40 focus:outline-none focus:ring-4 focus:ring-volt/50"
            />
          </div>
        </Container>
      </section>

      <Container className="flex flex-col gap-8 py-10 lg:flex-row lg:items-start">
        <aside className="hidden shrink-0 lg:block lg:w-[280px]">
          <div className="sticky top-6 rounded-2xl border-2 border-ink bg-paper p-5 shadow-pop-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold uppercase text-ink">Filters</h3>
              {activeCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="font-display text-xs font-semibold uppercase tracking-wide text-charge hover:underline"
                >
                  Clear All
                </button>
              )}
            </div>
            <FilterPanel query={query} options={FILTER_OPTIONS} onChange={updateQuery} />
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-sm uppercase tracking-wide text-ink/60">
              Showing <span className="text-ink">{results.length}</span> of {inventory.length} vehicles
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setFiltersOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide text-ink lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
                {activeCount > 0 && (
                  <span className="ml-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-volt text-[10px] font-bold text-ink">
                    {activeCount}
                  </span>
                )}
              </button>

              <select
                value={query.sort}
                onChange={(e) => updateQuery({ sort: e.target.value as SortKey })}
                aria-label="Sort vehicles"
                className="rounded-full border-2 border-ink bg-paper px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide text-ink focus:outline-none focus:ring-4 focus:ring-volt/50"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              {!savingSearch ? (
                <Button variant="outline" size="sm" onClick={() => setSavingSearch(true)}>
                  <Bookmark className="h-4 w-4" />
                  Save This Search
                </Button>
              ) : (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    placeholder="My Search"
                    aria-label="Name this search"
                    autoFocus
                    className="w-36 rounded-full border-2 border-ink bg-paper px-3 py-2 text-xs text-ink focus:outline-none"
                  />
                  <Button variant="primary" size="sm" onClick={handleSaveSearch}>
                    Save
                  </Button>
                  <button
                    type="button"
                    aria-label="Cancel save search"
                    onClick={() => {
                      setSavingSearch(false);
                      setSearchName("");
                    }}
                    className="text-ink/50 hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {savedConfirmation && (
                <span className="inline-flex items-center gap-1 font-display text-xs font-semibold uppercase tracking-wide text-charge">
                  <Check className="h-4 w-4" />
                  Saved to My Garage
                </span>
              )}
            </div>
          </div>

          <ActiveFilterChips query={query} onChange={updateQuery} onClearAll={handleClearAll} />

          {results.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-2xl border-2 border-dashed border-ink/20 bg-fog py-16 text-center">
              <Frown className="h-10 w-10 text-ink/30" />
              <div>
                <p className="font-display text-xl font-bold uppercase text-ink">
                  No Vehicles Match Those Filters
                </p>
                <p className="mx-auto mt-1 max-w-sm text-sm text-ink/60">
                  Try widening your search or clearing a few filters &mdash; we&rsquo;ve got {inventory.length}{" "}
                  rigs on the lot waiting for the right driver.
                </p>
              </div>
              <Button variant="primary" size="md" onClick={handleClearAll}>
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          )}
        </div>
      </Container>

      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/60"
            onClick={() => setFiltersOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl border-t-2 border-ink bg-paper p-5 shadow-pop">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold uppercase text-ink">Filters</h3>
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setFiltersOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <FilterPanel query={query} options={FILTER_OPTIONS} onChange={updateQuery} />
            <div className="mt-6 flex gap-3 pb-2">
              {activeCount > 0 && (
                <Button variant="outline" size="md" onClick={handleClearAll} className="flex-1">
                  Clear All
                </Button>
              )}
              <Button variant="primary" size="md" onClick={() => setFiltersOpen(false)} className="flex-1">
                Show {results.length} Results
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
