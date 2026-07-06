"use client";

import { X } from "lucide-react";
import { formatCurrency, formatMileage, type InventoryQuery } from "@/lib/inventory";

interface Chip {
  key: string;
  label: string;
  onRemove: () => void;
}

interface ActiveFilterChipsProps {
  query: InventoryQuery;
  onChange: (partial: Partial<InventoryQuery>) => void;
  onClearAll: () => void;
}

export default function ActiveFilterChips({ query, onChange, onClearAll }: ActiveFilterChipsProps) {
  const chips: Chip[] = [];

  if (query.search) {
    chips.push({
      key: "search",
      label: `"${query.search}"`,
      onRemove: () => onChange({ search: "" }),
    });
  }

  for (const condition of query.conditions) {
    chips.push({
      key: `condition-${condition}`,
      label: condition,
      onRemove: () => onChange({ conditions: query.conditions.filter((v) => v !== condition) }),
    });
  }

  for (const make of query.makes) {
    chips.push({
      key: `make-${make}`,
      label: make,
      onRemove: () => onChange({ makes: query.makes.filter((v) => v !== make) }),
    });
  }

  for (const bodyStyle of query.bodyStyles) {
    chips.push({
      key: `body-${bodyStyle}`,
      label: bodyStyle,
      onRemove: () => onChange({ bodyStyles: query.bodyStyles.filter((v) => v !== bodyStyle) }),
    });
  }

  for (const drivetrain of query.drivetrains) {
    chips.push({
      key: `drive-${drivetrain}`,
      label: drivetrain,
      onRemove: () => onChange({ drivetrains: query.drivetrains.filter((v) => v !== drivetrain) }),
    });
  }

  if (query.minPrice !== null || query.maxPrice !== null) {
    const label =
      query.minPrice !== null && query.maxPrice !== null
        ? `${formatCurrency(query.minPrice)} - ${formatCurrency(query.maxPrice)}`
        : query.minPrice !== null
          ? `${formatCurrency(query.minPrice)}+`
          : `Under ${formatCurrency(query.maxPrice as number)}`;
    chips.push({ key: "price", label, onRemove: () => onChange({ minPrice: null, maxPrice: null }) });
  }

  if (query.minYear !== null || query.maxYear !== null) {
    const label =
      query.minYear !== null && query.maxYear !== null
        ? `${query.minYear} - ${query.maxYear}`
        : query.minYear !== null
          ? `${query.minYear}+`
          : `${query.maxYear} & older`;
    chips.push({ key: "year", label, onRemove: () => onChange({ minYear: null, maxYear: null }) });
  }

  if (query.maxMileage !== null) {
    chips.push({
      key: "mileage",
      label: `Under ${formatMileage(query.maxMileage)}`,
      onRemove: () => onChange({ maxMileage: null }),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="mb-5 flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.onRemove}
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-wide text-ink transition-colors hover:bg-fog"
        >
          {chip.label}
          <X className="h-3.5 w-3.5" />
        </button>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="font-display text-xs font-semibold uppercase tracking-wide text-charge underline-offset-2 hover:underline"
      >
        Clear All
      </button>
    </div>
  );
}
