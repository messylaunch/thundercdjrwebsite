"use client";

import { useState, type FormEvent } from "react";
import { Check, Mail, MessageSquare, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import type { GarageProfile } from "@/lib/garage";
import type { BodyStyle, Make } from "@/lib/types";

const MAKE_OPTIONS: Make[] = ["Chrysler", "Dodge", "Jeep", "Ram"];
const BODY_STYLE_OPTIONS: BodyStyle[] = [
  "Sedan",
  "SUV",
  "Truck",
  "Minivan",
  "Coupe",
  "Convertible",
  "Hatchback",
];

const CONTACT_OPTIONS: {
  value: GarageProfile["preferredContact"];
  label: string;
  icon: typeof MessageSquare;
}[] = [
  { value: "Text", label: "Text", icon: MessageSquare },
  { value: "Email", label: "Email", icon: Mail },
  { value: "Phone", label: "Phone", icon: Phone },
];

export default function OnboardingForm({
  onSubmit,
}: {
  onSubmit: (profile: GarageProfile) => void;
}) {
  const [name, setName] = useState("");
  const [zip, setZip] = useState("");
  const [preferredContact, setPreferredContact] = useState<GarageProfile["preferredContact"]>("Text");
  const [interests, setInterests] = useState<string[]>([]);

  const toggleInterest = (value: string) => {
    setInterests((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
  };

  const canSubmit = name.trim().length > 0 && zip.trim().length >= 5;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit({ name: name.trim(), zip: zip.trim(), preferredContact, interests });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-8 rounded-2xl border-2 border-ink bg-paper p-6 shadow-pop sm:p-8"
    >
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-ink sm:text-3xl">
          Let&rsquo;s Set Up Your Garage
        </h2>
        <p className="max-w-xl text-sm leading-relaxed text-ink/60">
          Saved to this browser only &mdash; no account, no password, nothing synced anywhere else.
          Tell us a little about what you&rsquo;re after and we&rsquo;ll surface the right rigs first.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="font-display text-xs font-semibold uppercase tracking-widest text-ink/50">
            Your Name
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jamie Rivera"
            className="rounded-lg border-2 border-mist bg-paper px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-display text-xs font-semibold uppercase tracking-widest text-ink/50">
            Zip Code
          </span>
          <input
            type="text"
            inputMode="numeric"
            required
            maxLength={5}
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/[^0-9]/g, ""))}
            placeholder="93650"
            className="rounded-lg border-2 border-mist bg-paper px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
          />
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-display text-xs font-semibold uppercase tracking-widest text-ink/50">
          How Should We Reach You?
        </span>
        <div className="flex flex-wrap gap-2">
          {CONTACT_OPTIONS.map(({ value, label, icon: Icon }) => {
            const active = preferredContact === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setPreferredContact(value)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide transition-colors ${
                  active
                    ? "border-ink bg-volt text-ink"
                    : "border-mist bg-paper text-ink/60 hover:border-ink/40"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-display text-xs font-semibold uppercase tracking-widest text-ink/50">
          What Are You Interested In? <span className="normal-case text-ink/40">(optional)</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {[...MAKE_OPTIONS, ...BODY_STYLE_OPTIONS].map((option) => {
            const active = interests.includes(option);
            return (
              <button
                key={option}
                type="button"
                onClick={() => toggleInterest(option)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-ink bg-charge text-paper"
                    : "border-mist bg-paper text-ink/60 hover:border-ink/40"
                }`}
              >
                {active && <Check className="h-3 w-3" />}
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Button type="submit" variant="primary" size="lg" disabled={!canSubmit}>
          Save My Garage
        </Button>
        <p className="text-xs text-ink/40">No spam. No sales calls unless you ask for one.</p>
      </div>
    </form>
  );
}
