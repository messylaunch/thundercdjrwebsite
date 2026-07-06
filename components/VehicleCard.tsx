"use client";

import Link from "next/link";
import { Heart, Gauge, Fuel } from "lucide-react";
import type { Vehicle } from "@/lib/types";
import { formatCurrency, formatMileage } from "@/lib/inventory";
import { useGarage } from "@/lib/garage";
import VehicleGraphic from "./VehicleGraphic";
import Badge from "./ui/Badge";

const BADGE_TONE: Record<string, "volt" | "signal" | "charge" | "ink"> = {
  "New Arrival": "charge",
  "Price Drop": "signal",
  Certified: "volt",
  "Low Mileage": "ink",
  "One Owner": "ink",
  "Limited Stock": "signal",
  "Employee Pick": "volt",
};

export default function VehicleCard({
  vehicle,
  compact = false,
}: {
  vehicle: Vehicle;
  compact?: boolean;
}) {
  const { isSaved, toggleSaved, hydrated } = useGarage();
  const saved = hydrated && isSaved(vehicle.id);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border-2 border-ink bg-paper transition-transform hover:-translate-y-1">
      <Link href={`/inventory/${vehicle.slug}`} className="relative block overflow-hidden border-b-2 border-ink bg-fog">
        <VehicleGraphic
          bodyStyle={vehicle.bodyStyle}
          colorHex={vehicle.exteriorColorHex}
          className="aspect-[16/10] w-full"
          badgeLabel={`${vehicle.year} ${vehicle.make} ${vehicle.model} in ${vehicle.exteriorColor}`}
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {vehicle.badges.slice(0, compact ? 1 : 2).map((badge) => (
            <Badge key={badge} tone={BADGE_TONE[badge] ?? "ink"}>
              {badge}
            </Badge>
          ))}
        </div>
      </Link>

      <button
        type="button"
        onClick={() => toggleSaved(vehicle.id)}
        aria-pressed={saved}
        aria-label={saved ? "Remove from My Garage" : "Save to My Garage"}
        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink transition-colors hover:bg-volt"
      >
        <Heart className="h-4 w-4" fill={saved ? "var(--color-signal)" : "none"} stroke={saved ? "var(--color-signal)" : "currentColor"} />
      </button>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-widest text-charge">
            {vehicle.condition}
          </p>
          <Link href={`/inventory/${vehicle.slug}`}>
            <h3 className="font-display text-lg font-bold uppercase leading-tight text-ink hover:text-charge">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h3>
          </Link>
          <p className="text-sm text-ink/60">{vehicle.trim}</p>
        </div>

        {!compact && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink/70">
            <span className="inline-flex items-center gap-1">
              <Gauge className="h-3.5 w-3.5" /> {formatMileage(vehicle.mileage)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Fuel className="h-3.5 w-3.5" /> {vehicle.drivetrain}
            </span>
            <span>{vehicle.exteriorColor}</span>
          </div>
        )}

        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div>
            <p className="font-display text-2xl font-bold text-ink">{formatCurrency(vehicle.price)}</p>
            {vehicle.msrp && vehicle.msrp > vehicle.price && (
              <p className="text-xs text-ink/40 line-through">{formatCurrency(vehicle.msrp)} MSRP</p>
            )}
          </div>
          <Link
            href={`/inventory/${vehicle.slug}`}
            className="rounded-full bg-ink px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide text-paper transition-colors hover:bg-charge"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
