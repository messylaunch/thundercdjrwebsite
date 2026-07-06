"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Heart,
  MessageSquareText,
  Repeat,
  Calculator,
  Gauge,
  Fuel,
  Settings,
  Users,
  Palette,
  Armchair,
  Hash,
  FileDigit,
  ChevronDown,
  Check,
} from "lucide-react";
import type { Vehicle } from "@/lib/types";
import { formatCurrency, formatMileage, estimateMonthlyPayment } from "@/lib/inventory";
import { useGarage } from "@/lib/garage";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import VehicleCard from "@/components/VehicleCard";
import VehicleGraphic from "@/components/VehicleGraphic";

const BADGE_TONE: Record<string, "volt" | "signal" | "charge" | "ink"> = {
  "New Arrival": "charge",
  "Price Drop": "signal",
  Certified: "volt",
  "Low Mileage": "ink",
  "One Owner": "ink",
  "Limited Stock": "signal",
  "Employee Pick": "volt",
};

const TERM_OPTIONS = [36, 48, 60, 72];

export default function VDPView({
  vehicle,
  similar,
}: {
  vehicle: Vehicle;
  similar: Vehicle[];
}) {
  const { isSaved, toggleSaved, addRecentlyViewed, hydrated } = useGarage();

  useEffect(() => {
    addRecentlyViewed(vehicle.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vehicle.id]);

  const saved = hydrated && isSaved(vehicle.id);

  const [downPayment, setDownPayment] = useState(2000);
  const [apr, setApr] = useState(6.9);
  const [termMonths, setTermMonths] = useState(60);

  const monthlyPayment = useMemo(
    () => estimateMonthlyPayment(vehicle.price, { downPayment, apr, termMonths }),
    [vehicle.price, downPayment, apr, termMonths],
  );

  const smsHref = `sms:15551234587?body=${encodeURIComponent(
    `Hi Thunder CDJR, I'm interested in the ${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim} (Stock #${vehicle.stockNumber}). Can you tell me more?`,
  )}`;

  const hasPriceDrop = vehicle.msrp !== undefined && vehicle.msrp > vehicle.price;

  return (
    <>
      {/* HERO */}
      <section className="border-b-2 border-ink bg-fog">
        <Container className="grid gap-8 py-10 lg:grid-cols-5 lg:gap-10 lg:py-14">
          {/* Illustration panel */}
          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border-2 border-ink bg-paper shadow-pop">
              <VehicleGraphic
                bodyStyle={vehicle.bodyStyle}
                colorHex={vehicle.exteriorColorHex}
                className="aspect-[16/10] w-full"
                badgeLabel={`${vehicle.year} ${vehicle.make} ${vehicle.model} in ${vehicle.exteriorColor}`}
              />
            </div>

            {/* At-a-glance strip */}
            <div className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl border-2 border-ink bg-paper p-4 shadow-pop-sm">
              <div className="flex items-center gap-2">
                <span
                  className="h-6 w-6 rounded-full border-2 border-ink"
                  style={{ backgroundColor: vehicle.exteriorColorHex }}
                  aria-hidden
                />
                <div className="text-xs">
                  <p className="text-ink/50">Exterior</p>
                  <p className="font-display font-semibold uppercase tracking-wide text-ink">
                    {vehicle.exteriorColor}
                  </p>
                </div>
              </div>
              <div className="h-8 w-px bg-ink/15" aria-hidden />
              <div className="flex items-center gap-2">
                <span
                  className="h-6 w-6 rounded-full border-2 border-ink bg-ink-soft"
                  aria-hidden
                />
                <div className="text-xs">
                  <p className="text-ink/50">Interior</p>
                  <p className="font-display font-semibold uppercase tracking-wide text-ink">
                    {vehicle.interiorColor}
                  </p>
                </div>
              </div>
              {vehicle.badges.length > 0 && (
                <>
                  <div className="h-8 w-px bg-ink/15" aria-hidden />
                  <div className="flex flex-wrap gap-1.5">
                    {vehicle.badges.map((badge) => (
                      <Badge key={badge} tone={BADGE_TONE[badge] ?? "ink"}>
                        {badge}
                      </Badge>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Title / price / CTA block */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-charge">
                {vehicle.condition}
              </p>
              <h1 className="mt-1 text-balance font-display text-3xl font-bold uppercase leading-tight tracking-tight text-ink sm:text-4xl">
                {vehicle.year} {vehicle.make} {vehicle.model}
              </h1>
              <p className="mt-1 font-display text-lg font-semibold uppercase tracking-wide text-ink/60">
                {vehicle.trim}
              </p>

              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink/70">
                <span className="inline-flex items-center gap-1">
                  <Gauge className="h-4 w-4" /> {formatMileage(vehicle.mileage)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Hash className="h-4 w-4" /> Stock #{vehicle.stockNumber}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-ink bg-paper p-5 shadow-pop">
              <div className="flex items-end gap-3">
                <p className="font-display text-4xl font-bold text-ink">
                  {formatCurrency(vehicle.price)}
                </p>
                {hasPriceDrop && (
                  <p className="pb-1 text-base text-ink/40 line-through">
                    {formatCurrency(vehicle.msrp as number)}
                  </p>
                )}
              </div>
              {hasPriceDrop && (
                <p className="mt-1 font-display text-xs font-semibold uppercase tracking-wide text-signal">
                  You save {formatCurrency((vehicle.msrp as number) - vehicle.price)} off MSRP
                </p>
              )}

              <div className="mt-5 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => toggleSaved(vehicle.id)}
                  aria-pressed={saved}
                  className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink px-6 py-3 font-display text-sm font-semibold uppercase tracking-wide transition-all duration-150 ${
                    saved
                      ? "bg-signal text-paper shadow-pop-sm"
                      : "bg-paper text-ink shadow-pop hover:shadow-pop-sm hover:translate-x-[2px] hover:translate-y-[2px]"
                  }`}
                >
                  <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
                  {saved ? "Saved to My Garage" : "Save to My Garage"}
                </button>

                <Button href={smsHref} variant="primary" className="w-full">
                  <MessageSquareText className="h-4 w-4" /> Text Us About This Vehicle
                </Button>

                <Button href="/account" variant="secondary" className="w-full">
                  <Repeat className="h-4 w-4" /> Value Your Trade
                </Button>

                <a
                  href="#payment-calculator"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-transparent px-6 py-3 font-display text-sm font-semibold uppercase tracking-wide text-ink underline decoration-2 underline-offset-4 transition-colors hover:text-charge"
                >
                  <Calculator className="h-4 w-4" /> Estimate My Payment
                  <ChevronDown className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* KEY SPECS */}
      <section className="bg-paper py-14">
        <Container>
          <SectionHeading eyebrow="Specs" title="Key Specs" align="left" />
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border-2 border-ink bg-ink sm:grid-cols-3 lg:grid-cols-5">
            {[
              { icon: Settings, label: "Engine", value: vehicle.engine },
              { icon: Settings, label: "Transmission", value: vehicle.transmission },
              { icon: Gauge, label: "Drivetrain", value: vehicle.drivetrain },
              { icon: Fuel, label: "Fuel Type", value: vehicle.fuelType },
              {
                icon: Gauge,
                label: "MPG City / Hwy",
                value: `${vehicle.mpgCity} / ${vehicle.mpgHighway}`,
              },
              { icon: Users, label: "Seating", value: `${vehicle.seating} seats` },
              { icon: Palette, label: "Exterior Color", value: vehicle.exteriorColor },
              { icon: Armchair, label: "Interior Color", value: vehicle.interiorColor },
              { icon: Hash, label: "Stock Number", value: vehicle.stockNumber },
              { icon: FileDigit, label: "VIN", value: vehicle.vin },
            ].map((spec) => (
              <div key={spec.label} className="flex flex-col gap-1.5 bg-paper p-4">
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wide text-ink/50">
                  <spec.icon className="h-3.5 w-3.5" /> {spec.label}
                </span>
                <span className="font-display text-sm font-semibold uppercase tracking-wide text-ink break-words">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* PAYMENT CALCULATOR */}
      <section id="payment-calculator" className="scroll-mt-24 bg-ink py-16 text-paper">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <SectionHeading
            eyebrow="Payment Calculator"
            title="Estimate Your Monthly Payment"
            description="Adjust the numbers to see roughly what this vehicle could cost per month. This is a ballpark figure &mdash; the real number, with tax, fees, and any trade-in or incentives applied, gets locked in with our finance team."
            tone="light"
          />

          <div className="rounded-2xl border-2 border-paper/20 bg-ink-soft p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="font-display text-xs font-semibold uppercase tracking-wide text-mist">
                  Down Payment
                </span>
                <div className="flex items-center gap-2 rounded-xl border-2 border-paper/20 bg-ink px-4 py-3">
                  <span className="text-paper/50">$</span>
                  <input
                    type="number"
                    min={0}
                    step={100}
                    value={downPayment}
                    onChange={(e) => setDownPayment(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full bg-transparent text-paper outline-none"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-display text-xs font-semibold uppercase tracking-wide text-mist">
                  APR (%)
                </span>
                <div className="flex items-center gap-2 rounded-xl border-2 border-paper/20 bg-ink px-4 py-3">
                  <input
                    type="number"
                    min={0}
                    max={29}
                    step={0.1}
                    value={apr}
                    onChange={(e) => setApr(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full bg-transparent text-paper outline-none"
                  />
                  <span className="text-paper/50">%</span>
                </div>
              </label>

              <label className="flex flex-col gap-2 sm:col-span-2">
                <span className="font-display text-xs font-semibold uppercase tracking-wide text-mist">
                  Loan Term
                </span>
                <select
                  value={termMonths}
                  onChange={(e) => setTermMonths(Number(e.target.value))}
                  className="w-full appearance-none rounded-xl border-2 border-paper/20 bg-ink px-4 py-3 text-paper outline-none"
                >
                  {TERM_OPTIONS.map((term) => (
                    <option key={term} value={term} className="bg-ink text-paper">
                      {term} months
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-6 rounded-xl border-2 border-volt bg-ink p-6 text-center">
              <p className="font-display text-xs font-semibold uppercase tracking-wide text-mist">
                Estimated Monthly Payment
              </p>
              <p className="mt-1 font-display text-5xl font-bold text-volt">
                {formatCurrency(Math.round(monthlyPayment))}
                <span className="text-lg text-mist">/mo</span>
              </p>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-mist/70">
              Estimate only &mdash; excludes tax, title, registration, and dealer fees. Actual
              payment depends on credit approval and terms confirmed with our finance team.
            </p>

            <Button href={smsHref} variant="primary" className="mt-5 w-full">
              <MessageSquareText className="h-4 w-4" /> Ask About Financing
            </Button>
          </div>
        </Container>
      </section>

      {/* FEATURES */}
      <section className="bg-fog py-16">
        <Container>
          <SectionHeading
            eyebrow="Features"
            title="What Makes This One Stand Out"
            description={vehicle.description}
          />

          {vehicle.highlights.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {vehicle.highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-volt px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide text-ink shadow-pop-sm"
                >
                  <Check className="h-3.5 w-3.5" /> {highlight}
                </span>
              ))}
            </div>
          )}

          {vehicle.features.length > 0 && (
            <div className="mt-8 rounded-2xl border-2 border-ink bg-paper p-6 shadow-pop sm:p-8">
              <h3 className="font-display text-lg font-bold uppercase tracking-wide text-ink">
                Full Feature List
              </h3>
              <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {vehicle.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-ink/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-charge" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      {/* SIMILAR VEHICLES */}
      {similar.length > 0 && (
        <section className="bg-paper py-16">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Keep Looking"
                title="Similar Vehicles"
                description="More rigs in the same neighborhood, in case this one's not quite the match."
              />
              <Link
                href="/inventory"
                className="font-display text-sm font-semibold uppercase tracking-wide text-charge hover:text-ink"
              >
                View Full Inventory
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {similar.map((v) => (
                <VehicleCard key={v.id} vehicle={v} compact />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
