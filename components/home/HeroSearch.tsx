import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Truck, Mountain, Car, Users, Zap } from "lucide-react";
import type { BodyStyle } from "@/lib/types";
import { queryToSearchParams } from "@/lib/inventory";
import VehicleGraphic from "@/components/VehicleGraphic";

interface Tile {
  bodyStyle: BodyStyle;
  label: string;
  icon: LucideIcon;
  colorHex: string;
}

const TILES: Tile[] = [
  { bodyStyle: "Truck", label: "Trucks", icon: Truck, colorHex: "#2454FF" },
  { bodyStyle: "SUV", label: "SUVs", icon: Mountain, colorHex: "#0A0C10" },
  { bodyStyle: "Sedan", label: "Sedans", icon: Car, colorHex: "#E0B400" },
  { bodyStyle: "Minivan", label: "Minivans", icon: Users, colorHex: "#17389E" },
  { bodyStyle: "Coupe", label: "Coupes", icon: Zap, colorHex: "#FFD100" },
];

export default function HeroSearch() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
      {TILES.map((tile) => {
        const Icon = tile.icon;
        const href = `/inventory?${queryToSearchParams({ bodyStyles: [tile.bodyStyle] }).toString()}`;
        return (
          <Link
            key={tile.bodyStyle}
            href={href}
            className="group flex flex-col items-center gap-3 rounded-2xl border-2 border-ink-line bg-ink-soft p-3 text-center transition-colors hover:border-volt"
          >
            <div className="w-full overflow-hidden rounded-xl border-2 border-ink-line bg-fog">
              <VehicleGraphic
                bodyStyle={tile.bodyStyle}
                colorHex={tile.colorHex}
                className="aspect-[16/10] w-full"
                badgeLabel={`Browse ${tile.label}`}
              />
            </div>
            <span className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide text-paper transition-colors group-hover:text-volt">
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {tile.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
