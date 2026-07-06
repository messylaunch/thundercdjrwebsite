"use client";

import { useState, type FormEvent } from "react";
import { Calculator, TriangleAlert } from "lucide-react";
import Button from "@/components/ui/Button";
import { formatCurrency } from "@/lib/inventory";
import type { Make } from "@/lib/types";

const MAKE_OPTIONS: Make[] = ["Chrysler", "Dodge", "Jeep", "Ram"];

type ConditionKey = "Excellent" | "Good" | "Fair";

const CONDITION_MULTIPLIER: Record<ConditionKey, number> = {
  Excellent: 1.08,
  Good: 0.96,
  Fair: 0.8,
};

// Rough "starting point" values by make, standing in for the body-style and
// trim assumptions we don't have per-model data for. Deliberately
// conservative, roughly-current-model-year figures.
const MAKE_BASE_VALUE: Record<Make, number> = {
  Ram: 42000,
  Jeep: 34000,
  Dodge: 30000,
  Chrysler: 28000,
};

const CURRENT_YEAR = new Date().getFullYear();
const YEAR_OPTIONS = Array.from({ length: 26 }, (_, i) => CURRENT_YEAR - i);

interface EstimateResult {
  low: number;
  high: number;
  age: number;
  expectedMileage: number;
  mileageAdjustment: number;
}

// Deterministic, explainable ballpark formula:
//   1. Start from a base value for the make, depreciated ~12%/year (compounding).
//   2. Adjust for mileage vs. a typical 12,000 mi/year pace, ~$0.05 per mile
//      over or under that pace (capped at +/- $6,000).
//   3. Apply a condition multiplier.
//   4. Present a +/-10% range around that midpoint, rounded to the nearest $50.
function computeEstimate(input: {
  year: number;
  make: Make;
  mileage: number;
  condition: ConditionKey;
}): EstimateResult {
  const age = Math.max(CURRENT_YEAR - input.year, 0);

  const ageFactor = Math.max(Math.pow(0.88, age), 0.12);
  const baseAfterAge = MAKE_BASE_VALUE[input.make] * ageFactor;

  const expectedMileage = age * 12000;
  const mileageDelta = input.mileage - expectedMileage;
  const mileageAdjustment = Math.max(Math.min(-mileageDelta * 0.05, 6000), -6000);

  const conditioned = (baseAfterAge + mileageAdjustment) * CONDITION_MULTIPLIER[input.condition];
  const midpoint = Math.max(conditioned, 500);

  const roundTo50 = (n: number) => Math.round(n / 50) * 50;

  return {
    low: roundTo50(midpoint * 0.9),
    high: roundTo50(midpoint * 1.1),
    age,
    expectedMileage,
    mileageAdjustment,
  };
}

export default function TradeInEstimator() {
  const [year, setYear] = useState<number>(CURRENT_YEAR - 3);
  const [make, setMake] = useState<Make>("Jeep");
  const [model, setModel] = useState("");
  const [mileage, setMileage] = useState<number>(36000);
  const [condition, setCondition] = useState<ConditionKey>("Good");
  const [result, setResult] = useState<EstimateResult | null>(null);
  const [submittedFor, setSubmittedFor] = useState<{ year: number; make: Make; model: string } | null>(
    null,
  );

  const handleEstimate = (e: FormEvent) => {
    e.preventDefault();
    const safeMileage = Number.isFinite(mileage) ? Math.max(mileage, 0) : 0;
    setResult(computeEstimate({ year, make, mileage: safeMileage, condition }));
    setSubmittedFor({ year, make, model: model.trim() });
  };

  return (
    <section className="flex flex-col gap-5 rounded-2xl border-2 border-ink bg-ink-soft p-6 text-paper shadow-pop sm:p-8">
      <div className="flex items-center gap-2">
        <Calculator className="h-5 w-5 text-volt" />
        <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-paper">
          Trade-In Value Estimator
        </h2>
      </div>
      <p className="max-w-2xl text-sm leading-relaxed text-paper/60">
        A quick, ballpark number based on year, mileage, and condition &mdash; not an appraisal.
        Fill it in and press Estimate.
      </p>

      <form onSubmit={handleEstimate} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <label className="flex flex-col gap-1.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-widest text-paper/50">
            Year
          </span>
          <select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="rounded-lg border-2 border-ink-line bg-ink px-3 py-2.5 text-sm text-paper focus:border-volt focus:outline-none"
          >
            {YEAR_OPTIONS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-widest text-paper/50">
            Make
          </span>
          <select
            value={make}
            onChange={(e) => setMake(e.target.value as Make)}
            className="rounded-lg border-2 border-ink-line bg-ink px-3 py-2.5 text-sm text-paper focus:border-volt focus:outline-none"
          >
            {MAKE_OPTIONS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-widest text-paper/50">
            Model
          </span>
          <input
            type="text"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder="Grand Cherokee"
            className="rounded-lg border-2 border-ink-line bg-ink px-3 py-2.5 text-sm text-paper placeholder:text-paper/30 focus:border-volt focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-widest text-paper/50">
            Mileage
          </span>
          <input
            type="number"
            min={0}
            inputMode="numeric"
            value={mileage}
            onChange={(e) => setMileage(Number(e.target.value))}
            className="rounded-lg border-2 border-ink-line bg-ink px-3 py-2.5 text-sm text-paper focus:border-volt focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-widest text-paper/50">
            Condition
          </span>
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value as ConditionKey)}
            className="rounded-lg border-2 border-ink-line bg-ink px-3 py-2.5 text-sm text-paper focus:border-volt focus:outline-none"
          >
            <option value="Excellent">Excellent</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
          </select>
        </label>

        <div className="sm:col-span-2 lg:col-span-5">
          <Button type="submit" variant="primary" size="md">
            Estimate Trade-In Value
          </Button>
        </div>
      </form>

      {result && submittedFor && (
        <div className="flex flex-col gap-3 rounded-xl border-2 border-volt bg-ink p-5">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-volt">
            Ballpark Range for Your {submittedFor.year} {submittedFor.make}
            {submittedFor.model ? ` ${submittedFor.model}` : ""}
          </p>
          <p className="font-display text-3xl font-bold text-paper sm:text-4xl">
            {formatCurrency(result.low)} &ndash; {formatCurrency(result.high)}
          </p>
          <ul className="flex flex-col gap-1 text-xs text-paper/50">
            <li>Starting point for a {result.age}-year-old {submittedFor.make}, depreciated for age.</li>
            <li>
              Mileage adjustment of {result.mileageAdjustment >= 0 ? "+" : "-"}
              {formatCurrency(Math.abs(Math.round(result.mileageAdjustment)))} vs. a typical{" "}
              {new Intl.NumberFormat("en-US").format(Math.round(result.expectedMileage))}-mile pace.
            </li>
            <li>{condition} condition applied.</li>
          </ul>
          <div className="flex items-start gap-2 rounded-lg bg-signal/10 p-3 text-xs text-paper/70">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
            <p>
              Instant ballpark estimate only &mdash; get your firm, no-obligation offer in person or
              by text.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
