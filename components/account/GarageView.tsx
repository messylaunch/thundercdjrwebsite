"use client";

import { useMemo } from "react";
import { Heart, History, Sparkles, Trash2 } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import VehicleCard from "@/components/VehicleCard";
import { useGarage } from "@/lib/garage";
import { inventory } from "@/data/inventory";
import { DEFAULT_QUERY, filterVehicles } from "@/lib/inventory";
import type { Vehicle } from "@/lib/types";
import OnboardingForm from "./OnboardingForm";
import SavedSearchesSection from "./SavedSearchesSection";
import TradeInEstimator from "./TradeInEstimator";

const INVENTORY_BY_ID = new Map(inventory.map((v) => [v.id, v]));

function lookUp(ids: string[]): Vehicle[] {
  return ids.map((id) => INVENTORY_BY_ID.get(id)).filter((v): v is Vehicle => Boolean(v));
}

function getRecommended(interests: string[], savedVehicleIds: string[]): Vehicle[] {
  const notSaved = (v: Vehicle) => !savedVehicleIds.includes(v.id);

  if (interests.length > 0) {
    const matches = inventory.filter(
      (v) => notSaved(v) && (interests.includes(v.make) || interests.includes(v.bodyStyle)),
    );
    if (matches.length > 0) {
      return [...matches].sort((a, b) => a.daysOnLot - b.daysOnLot).slice(0, 4);
    }
  }

  // No interests set, or nothing on the lot matches them: fall back to a
  // handful of generally-featured vehicles instead of an empty row.
  return filterVehicles(inventory, DEFAULT_QUERY)
    .filter(notSaved)
    .slice(0, 4);
}

export default function GarageView() {
  const { profile, hydrated, savedVehicleIds, recentlyViewed, setProfile, clearProfile } = useGarage();

  const recommended = useMemo(
    () => (profile ? getRecommended(profile.interests, savedVehicleIds) : []),
    [profile, savedVehicleIds],
  );

  const savedVehicles = useMemo(() => lookUp(savedVehicleIds), [savedVehicleIds]);
  const recentVehicles = useMemo(() => lookUp(recentlyViewed), [recentlyViewed]);

  return (
    <>
      <section className="border-b-2 border-ink bg-storm text-paper">
        <Container className="py-12 sm:py-16">
          <SectionHeading
            eyebrow="My Garage"
            title={profile ? `Welcome Back, ${profile.name}` : "My Garage"}
            description="Your saved vehicles, saved searches, and recently viewed rigs, kept right here in this browser. No account, no password, and nothing synced anywhere else."
            tone="light"
          />
        </Container>
      </section>

      <Container className="flex flex-col gap-14 py-10 sm:py-14">
        {!hydrated ? (
          <div className="flex min-h-[30vh] items-center justify-center">
            <p className="font-display text-sm uppercase tracking-widest text-ink/40">
              Loading your Garage&hellip;
            </p>
          </div>
        ) : !profile ? (
          <OnboardingForm onSubmit={setProfile} />
        ) : (
          <>
            <section className="flex flex-col gap-5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-charge" />
                <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-ink">
                  Picked For You
                </h2>
              </div>
              {recommended.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {recommended.map((v) => (
                    <VehicleCard key={v.id} vehicle={v} compact />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-ink/60">
                  We don&rsquo;t have a match for your interests on the lot right now &mdash; check
                  back soon.
                </p>
              )}
            </section>

            <section className="flex flex-col gap-5">
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-ink" />
                <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-ink">
                  Saved Vehicles
                </h2>
              </div>
              {savedVehicles.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {savedVehicles.map((v) => (
                    <VehicleCard key={v.id} vehicle={v} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-start gap-4 rounded-2xl border-2 border-dashed border-ink/20 bg-fog p-8">
                  <p className="text-sm text-ink/60">
                    Nothing saved yet. Tap the heart on any vehicle to keep it here.
                  </p>
                  <Button href="/inventory" variant="primary" size="sm">
                    Browse Inventory
                  </Button>
                </div>
              )}
            </section>

            <SavedSearchesSection />

            <section className="flex flex-col gap-5">
              <div className="flex items-center gap-2">
                <History className="h-5 w-5 text-ink" />
                <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-ink">
                  Recently Viewed
                </h2>
              </div>
              {recentVehicles.length > 0 ? (
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {recentVehicles.map((v) => (
                    <div key={v.id} className="w-60 shrink-0">
                      <VehicleCard vehicle={v} compact />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-ink/60">
                  Vehicles you look at on the lot will show up here for quick access.
                </p>
              )}
            </section>

            <TradeInEstimator />

            <section className="flex flex-col gap-4 rounded-2xl border-2 border-ink bg-fog p-6">
              <h2 className="font-display text-lg font-bold uppercase tracking-tight text-ink">
                Your Data
              </h2>
              <p className="max-w-2xl text-sm text-ink/70">
                Everything in your Garage &mdash; your profile, saved vehicles, saved searches, and
                recently viewed list &mdash; lives only in this browser&rsquo;s local storage. We
                never see it, and it never leaves this device.
              </p>
              <div>
                <Button variant="danger" size="sm" onClick={clearProfile}>
                  <Trash2 className="h-4 w-4" />
                  Clear My Profile
                </Button>
                <p className="mt-2 text-xs text-ink/50">
                  This removes your name, zip, contact preference, and interests from this browser.
                  It does not clear your saved vehicles, saved searches, or recently viewed list &mdash;
                  clear this site&rsquo;s data in your browser settings for that.
                </p>
              </div>
            </section>
          </>
        )}
      </Container>
    </>
  );
}
