import { Suspense } from "react";
import type { Metadata } from "next";
import InventoryClient from "@/components/inventory/InventoryClient";

export const metadata: Metadata = {
  title: "Inventory",
  description:
    "Search every new, used, and certified pre-owned Chrysler, Dodge, Jeep, and Ram vehicle at Thunder CDJR in Riverbend, CA.",
};

function InventoryFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-storm">
      <p className="font-display text-xl uppercase tracking-widest text-paper/60">Loading Inventory&hellip;</p>
    </div>
  );
}

export default function InventoryPage() {
  return (
    <Suspense fallback={<InventoryFallback />}>
      <InventoryClient />
    </Suspense>
  );
}
