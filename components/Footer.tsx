import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Logo from "./Logo";
import Container from "./ui/Container";

const SHOP_LINKS = [
  { href: "/inventory?conditions=New", label: "New Inventory" },
  { href: "/inventory?conditions=Used", label: "Used Inventory" },
  { href: "/inventory?conditions=Certified+Pre-Owned", label: "Certified Pre-Owned" },
  { href: "/inventory?bodyStyles=Truck", label: "Trucks" },
  { href: "/inventory?bodyStyles=SUV", label: "SUVs" },
];

const COMPANY_LINKS = [
  { href: "/about", label: "Our Story" },
  { href: "/blog", label: "Blog" },
  { href: "/financing", label: "Financing" },
  { href: "/account", label: "My Garage" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-paper">
      <Container className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-2">
          <Logo variant="light" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">
            Thunder Chrysler Dodge Jeep Ram has been putting this town behind the wheel of
            what it actually wants to drive &mdash; not what it settles for. Family owned,
            straight talk, zero pressure.
          </p>
          <div className="mt-6 flex gap-3">
            {["f", "IG", "YT"].map((label) => (
              <a
                key={label}
                href="#"
                aria-label="Thunder CDJR on social media"
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-paper/20 font-display text-xs font-bold transition-colors hover:border-volt hover:text-volt"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-volt">Shop</h3>
          <ul className="mt-4 space-y-2 text-sm text-mist">
            {SHOP_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-paper">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-volt">Company</h3>
          <ul className="mt-4 space-y-2 text-sm text-mist">
            {COMPANY_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-paper">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-volt">Visit Us</h3>
          <ul className="mt-4 space-y-3 text-sm text-mist">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-volt" />
              <span>2100 Thunder Way, Riverbend, CA 92807</span>
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-volt" />
              <a href="tel:15551234587" className="hover:text-paper">
                (555) 123-4587
              </a>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-volt" />
              <a href="mailto:hello@thundercdjr.example" className="hover:text-paper">
                hello@thundercdjr.example
              </a>
            </li>
            <li className="flex gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-volt" />
              <span>Mon&ndash;Sat 9a&ndash;8p &middot; Sun 10a&ndash;6p</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-ink-line">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-mist sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Thunder Chrysler Dodge Jeep Ram. All rights reserved.</p>
          <p className="font-display uppercase tracking-widest text-volt">Don&rsquo;t Dream It. Drive It.</p>
        </Container>
      </div>
    </footer>
  );
}
