"use client";

import type { BodyStyle, Condition, Drivetrain, Make } from "@/lib/types";
import type { FilterOptions, InventoryQuery } from "@/lib/inventory";
import { useDraftField } from "./useDraftField";

interface FilterPanelProps {
  query: InventoryQuery;
  options: FilterOptions;
  onChange: (partial: Partial<InventoryQuery>) => void;
  className?: string;
}

function toggleValue<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function parseNullableNumber(raw: string): number | null {
  if (raw.trim() === "") return null;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : null;
}

function CheckboxGroup<T extends string>({
  legend,
  options,
  selected,
  onToggle,
}: {
  legend: string;
  options: T[];
  selected: T[];
  onToggle: (value: T) => void;
}) {
  if (options.length === 0) return null;
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1 font-display text-xs font-semibold uppercase tracking-widest text-ink/50">
        {legend}
      </legend>
      <div className="flex flex-col gap-1.5">
        {options.map((option) => {
          const checked = selected.includes(option);
          return (
            <label
              key={option}
              className={`flex cursor-pointer items-center gap-2.5 rounded-lg border-2 px-3 py-2 text-sm font-medium transition-colors ${
                checked
                  ? "border-ink bg-volt text-ink"
                  : "border-mist bg-paper text-ink/70 hover:border-ink/40"
              }`}
            >
              <input
                type="checkbox"
                className="h-4 w-4 accent-ink"
                checked={checked}
                onChange={() => onToggle(option)}
              />
              {option}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function NumberField({
  label,
  value,
  onCommit,
  placeholder,
}: {
  label: string;
  value: string;
  onCommit: (value: string) => void;
  placeholder?: string;
}) {
  const [draft, setDraft] = useDraftField(value, onCommit);
  return (
    <label className="flex flex-1 flex-col gap-1">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/40">{label}</span>
      <input
        type="number"
        inputMode="numeric"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border-2 border-mist bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
      />
    </label>
  );
}

export default function FilterPanel({ query, options, onChange, className = "" }: FilterPanelProps) {
  return (
    <div className={`flex flex-col gap-6 ${className}`}>
      <CheckboxGroup<Condition>
        legend="Condition"
        options={options.conditions}
        selected={query.conditions}
        onToggle={(value) => onChange({ conditions: toggleValue(query.conditions, value) })}
      />

      <CheckboxGroup<Make>
        legend="Make"
        options={options.makes}
        selected={query.makes}
        onToggle={(value) => onChange({ makes: toggleValue(query.makes, value) })}
      />

      <CheckboxGroup<BodyStyle>
        legend="Body Style"
        options={options.bodyStyles}
        selected={query.bodyStyles}
        onToggle={(value) => onChange({ bodyStyles: toggleValue(query.bodyStyles, value) })}
      />

      <CheckboxGroup<Drivetrain>
        legend="Drivetrain"
        options={options.drivetrains}
        selected={query.drivetrains}
        onToggle={(value) => onChange({ drivetrains: toggleValue(query.drivetrains, value) })}
      />

      <div className="flex flex-col gap-2">
        <span className="font-display text-xs font-semibold uppercase tracking-widest text-ink/50">
          Price Range
        </span>
        <div className="flex items-end gap-2">
          <NumberField
            label="Min"
            value={query.minPrice === null ? "" : String(query.minPrice)}
            placeholder={`$${options.minPrice.toLocaleString()}`}
            onCommit={(v) => onChange({ minPrice: parseNullableNumber(v) })}
          />
          <span className="pb-2.5 text-ink/30">&ndash;</span>
          <NumberField
            label="Max"
            value={query.maxPrice === null ? "" : String(query.maxPrice)}
            placeholder={`$${options.maxPrice.toLocaleString()}`}
            onCommit={(v) => onChange({ maxPrice: parseNullableNumber(v) })}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-display text-xs font-semibold uppercase tracking-widest text-ink/50">
          Year Range
        </span>
        <div className="flex items-end gap-2">
          <NumberField
            label="Min"
            value={query.minYear === null ? "" : String(query.minYear)}
            placeholder={String(options.minYear)}
            onCommit={(v) => onChange({ minYear: parseNullableNumber(v) })}
          />
          <span className="pb-2.5 text-ink/30">&ndash;</span>
          <NumberField
            label="Max"
            value={query.maxYear === null ? "" : String(query.maxYear)}
            placeholder={String(options.maxYear)}
            onCommit={(v) => onChange({ maxYear: parseNullableNumber(v) })}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-display text-xs font-semibold uppercase tracking-widest text-ink/50">
          Max Mileage
        </span>
        <NumberField
          label="Miles"
          value={query.maxMileage === null ? "" : String(query.maxMileage)}
          placeholder={`${options.maxMileage.toLocaleString()} mi`}
          onCommit={(v) => onChange({ maxMileage: parseNullableNumber(v) })}
        />
      </div>
    </div>
  );
}
