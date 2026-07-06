"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Heart, Phone } from "lucide-react";
import Logo from "./Logo";
import Button from "./ui/Button";
import { useGarage } from "@/lib/garage";

const NAV_LINKS = [
  { href: "/inventory", label: "Inventory" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "Our Story" },
  { href: "/financing", label: "Financing" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { savedVehicleIds, hydrated } = useGarage();
  const savedCount = hydrated ? savedVehicleIds.length : 0;

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-ink">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12">
        <Logo variant="light" showTagline />

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 font-display text-sm font-semibold uppercase tracking-wide transition-colors ${
                  active ? "bg-volt text-ink" : "text-paper hover:bg-ink-soft"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/account"
            className="relative flex items-center gap-2 rounded-full border-2 border-paper/20 px-4 py-2 font-display text-sm font-semibold uppercase tracking-wide text-paper transition-colors hover:border-volt hover:text-volt"
          >
            <Heart className="h-4 w-4" />
            My Garage
            {savedCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-signal px-1 font-display text-[11px] font-bold text-paper">
                {savedCount}
              </span>
            )}
          </Link>
          <Button href="tel:15551234587" variant="primary" size="sm">
            <Phone className="h-3.5 w-3.5" /> (555) 123-4587
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-paper/30 text-paper lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t-2 border-ink-line bg-ink px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 font-display text-base font-semibold uppercase tracking-wide text-paper hover:bg-ink-soft"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/account"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-lg px-3 py-3 font-display text-base font-semibold uppercase tracking-wide text-paper hover:bg-ink-soft"
            >
              <span className="inline-flex items-center gap-2">
                <Heart className="h-4 w-4" /> My Garage
              </span>
              {savedCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-signal px-1 font-display text-[11px] font-bold text-paper">
                  {savedCount}
                </span>
              )}
            </Link>
          </nav>
          <Button href="tel:15551234587" variant="primary" size="md" className="mt-4 w-full">
            <Phone className="h-4 w-4" /> Call (555) 123-4587
          </Button>
        </div>
      )}
    </header>
  );
}
