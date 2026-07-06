import type { Metadata } from "next";
import {
  Banknote,
  CircleCheck,
  Handshake,
  MessageSquareText,
  Repeat,
  Scale,
  ShieldCheck,
  Zap,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import PaymentEstimator from "@/components/financing/PaymentEstimator";
import { faqs } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Financing",
  description:
    "Estimate your monthly payment, weigh leasing against buying, and start your application with Thunder CDJR's finance team in Riverbend, CA.",
};

const APPLY_SMS_HREF = `sms:15551234587?body=${encodeURIComponent(
  "Hi Thunder CDJR, I'd like to start a financing application. Here's my situation:",
)}`;

const financingFaqs = faqs.filter((f) => f.category === "Financing");

export default function FinancingPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-storm text-paper">
        <Container className="relative flex flex-col gap-6 py-20 sm:py-24 lg:py-28">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-paper/20 px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.2em] text-volt">
            Financing
          </span>
          <h1 className="text-balance max-w-3xl font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Real Numbers. No Runaround.
          </h1>
          <p className="text-balance max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">
            Every deal at Thunder starts with math you can actually check yourself. Run the
            numbers below, compare leasing against buying, then text our finance office when
            you&rsquo;re ready to lock something in.
          </p>
        </Container>
      </section>

      {/* PAYMENT ESTIMATOR */}
      <section className="bg-ink py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <SectionHeading
            eyebrow="Payment Calculator"
            title="Estimate Your Monthly Payment"
            description="Drop in a price, a down payment, and a term, and see roughly where you'd land. This works for any vehicle on the lot, or one you haven't found yet."
            tone="light"
          />
          <PaymentEstimator />
        </Container>
      </section>

      {/* LEASE VS BUY */}
      <section className="bg-fog py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Lease Or Buy"
            title="Two Honest Paths. You Pick."
            description="There's no wrong answer here, only the one that fits how you actually drive. We'll walk through both, straight, no steering you toward whichever pays us more."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* LEASE CARD */}
            <div className="flex flex-col gap-5 rounded-2xl border-2 border-ink bg-paper p-7 shadow-pop">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-ink">
                  Leasing
                </h3>
                <Badge tone="charge">Lower Payments</Badge>
              </div>
              <p className="text-sm leading-relaxed text-ink/70">
                You&rsquo;re paying for the miles you use, not the whole vehicle. Smaller monthly
                payments, a new ride every few years, and a warranty that covers most of what
                breaks.
              </p>
              <ul className="flex flex-col gap-3 text-sm text-ink/80">
                <li className="flex gap-2">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-charge" aria-hidden="true" />
                  Lower monthly payment than financing the same vehicle
                </li>
                <li className="flex gap-2">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-charge" aria-hidden="true" />
                  Hand back the keys every 2&ndash;3 years for something newer
                </li>
                <li className="flex gap-2">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-charge" aria-hidden="true" />
                  Stays under factory warranty for most of the term
                </li>
                <li className="flex gap-2">
                  <Scale className="mt-0.5 h-4 w-4 shrink-0 text-ink/40" aria-hidden="true" />
                  Mileage caps and wear-and-tear charges apply at turn-in
                </li>
                <li className="flex gap-2">
                  <Scale className="mt-0.5 h-4 w-4 shrink-0 text-ink/40" aria-hidden="true" />
                  You never build equity &mdash; there's no truck to sell later
                </li>
              </ul>
              <p className="mt-auto text-xs uppercase tracking-widest text-ink/40">
                Best for drivers who want lower payments and like switching vehicles often
              </p>
            </div>

            {/* BUY CARD */}
            <div className="flex flex-col gap-5 rounded-2xl border-2 border-ink bg-paper p-7 shadow-pop">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-ink">
                  Buying
                </h3>
                <Badge tone="volt">Builds Equity</Badge>
              </div>
              <p className="text-sm leading-relaxed text-ink/70">
                Every payment chips away at something you&rsquo;ll actually own. Drive it as long
                and as far as you want, then trade it, sell it, or run it into the ground &mdash;
                your call.
              </p>
              <ul className="flex flex-col gap-3 text-sm text-ink/80">
                <li className="flex gap-2">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-charge" aria-hidden="true" />
                  No mileage limits, no turn-in inspection
                </li>
                <li className="flex gap-2">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-charge" aria-hidden="true" />
                  Builds equity you can trade in or cash out later
                </li>
                <li className="flex gap-2">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-charge" aria-hidden="true" />
                  Once it's paid off, the payment goes away completely
                </li>
                <li className="flex gap-2">
                  <Scale className="mt-0.5 h-4 w-4 shrink-0 text-ink/40" aria-hidden="true" />
                  Higher monthly payment than an equivalent lease
                </li>
                <li className="flex gap-2">
                  <Scale className="mt-0.5 h-4 w-4 shrink-0 text-ink/40" aria-hidden="true" />
                  You're on the hook for repairs once the warranty runs out
                </li>
              </ul>
              <p className="mt-auto text-xs uppercase tracking-widest text-ink/40">
                Best for drivers who rack up miles or want to own the vehicle outright someday
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* TRADE-IN CALLOUT */}
      <section className="bg-volt py-14 sm:py-16">
        <Container className="flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:text-left">
          <div className="flex max-w-xl flex-col gap-3">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.2em] text-ink lg:mx-0 mx-auto">
              <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
              Trade-In
            </span>
            <h2 className="text-balance font-display text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl">
              Your Trade Can Cover The Down Payment
            </h2>
            <p className="text-balance text-base leading-relaxed text-ink/80 sm:text-lg">
              Save your current vehicle to My Garage and get a firm, written trade-in estimate
              before you ever set foot on the lot. It rolls straight into whatever numbers you
              ran above.
            </p>
          </div>
          <Button variant="secondary" size="lg" href="/account">
            <Repeat className="h-4 w-4" /> Value My Trade
          </Button>
        </Container>
      </section>

      {/* WHY FINANCE HERE */}
      <section className="bg-paper py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Why Here"
            title="A Finance Office That Talks Straight"
            description="No back-room disappearing acts, no surprise add-ons buried in the paperwork. Just two options, side by side, and a person who explains both."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex flex-col gap-3 rounded-2xl border-2 border-ink bg-paper p-6 shadow-pop-sm">
              <Handshake className="h-6 w-6 text-charge" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold uppercase tracking-wide text-ink">
                Wide Lender Network
              </h3>
              <p className="text-sm leading-relaxed text-ink/70">
                From prime credit unions to second-chance lenders, we shop your deal around
                instead of taking the first offer.
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl border-2 border-ink bg-paper p-6 shadow-pop-sm">
              <ShieldCheck className="h-6 w-6 text-charge" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold uppercase tracking-wide text-ink">
                No Hidden Add-Ons
              </h3>
              <p className="text-sm leading-relaxed text-ink/70">
                Every optional product gets explained and priced on its own line. Decline
                anything you don&rsquo;t want, no questions asked.
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl border-2 border-ink bg-paper p-6 shadow-pop-sm">
              <Zap className="h-6 w-6 text-charge" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold uppercase tracking-wide text-ink">
                Fast, Same-Day Answers
              </h3>
              <p className="text-sm leading-relaxed text-ink/70">
                Text your situation over and most pre-approvals come back the same day, before you
                ever schedule a visit.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* FINANCING FAQ */}
      <section className="bg-fog py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Financing FAQ"
            title="Questions We Get A Lot"
            description="Straight answers to the things people usually wonder about before they text us."
          />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {financingFaqs.map((faq) => (
              <div
                key={faq.question}
                className="flex flex-col gap-3 rounded-2xl border-2 border-ink bg-paper p-6 shadow-pop-sm"
              >
                <h3 className="font-display text-base font-bold uppercase tracking-wide text-ink">
                  {faq.question}
                </h3>
                <p className="text-sm leading-relaxed text-ink/70">{faq.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* START APPLICATION CTA */}
      <section className="bg-ink py-16 sm:py-20">
        <Container className="flex flex-col items-center gap-6 text-center">
          <Banknote className="h-10 w-10 text-volt" aria-hidden="true" />
          <h2 className="text-balance max-w-2xl font-display text-3xl font-bold uppercase tracking-tight text-paper sm:text-4xl">
            Ready To Start Your Application?
          </h2>
          <p className="text-balance max-w-xl text-base leading-relaxed text-mist sm:text-lg">
            We don&rsquo;t bury applications in an online form that goes nowhere. Text our finance
            team directly, tell us what you&rsquo;re driving and what you&rsquo;re after, and a
            real person answers back the same day.
          </p>
          <Button variant="primary" size="lg" href={APPLY_SMS_HREF}>
            <MessageSquareText className="h-4 w-4" /> Text Our Finance Team
          </Button>
        </Container>
      </section>
    </>
  );
}
