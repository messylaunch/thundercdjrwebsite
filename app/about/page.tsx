import type { Metadata } from "next";
import {
  Award,
  Clock,
  Compass,
  GraduationCap,
  Handshake,
  Heart,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Sparkles,
  Star,
  Trophy,
  Zap,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { team, testimonials } from "@/data/testimonials";
import type { TeamMember } from "@/lib/types";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story behind Thunder Chrysler Dodge Jeep Ram: a family-owned dealership in Riverbend, CA built on straight-talk pricing and zero pressure.",
};

const MANIFESTO_LINES = [
  "The price on the windshield is the price you pay.",
  "The person who answers your text actually works here.",
  "The truck you came for is still here when you arrive.",
];

const TIMELINE: { year: string; title: string; description: string }[] = [
  {
    year: "2004",
    title: "The Spark",
    description:
      "Ray Ferris opens Thunder CDJR in a two-bay garage on Route 9, selling six used trucks off a gravel lot with a folding card table for a finance desk.",
  },
  {
    year: "2009",
    title: "The No-Haggle Line",
    description:
      "Two other lots in the county close their doors during the recession. Thunder does the opposite: rips up the haggling script for good and locks every vehicle to one honest number.",
  },
  {
    year: "2014",
    title: "Thunder Way",
    description:
      "The dealership outgrows Route 9 and moves onto the current 12-acre lot at 2100 Thunder Way, becoming a fully authorized Chrysler Dodge Jeep Ram franchise with a 20-bay service center.",
  },
  {
    year: "2019",
    title: "Answers On Your Terms",
    description:
      "Thunder drops the hold music and scripted callbacks for good, committing every department to answering real questions by text or email, same day, from a real name.",
  },
  {
    year: "2023",
    title: "The Ignition Fund",
    description:
      "Thunder launches its scholarship and youth sports program, turning two decades of local goodwill into something the next generation of Riverbend can actually use.",
  },
];

const VALUES = [
  {
    icon: Handshake,
    title: "Straight-Talk Pricing",
    copy: "Every vehicle wears a one-page breakdown, tax and fees spelled out before you sit down. If a number changes, we tell you why. There is no back room and no manager to go check with.",
  },
  {
    icon: MessageSquareText,
    title: "Real Answers, Any Hour",
    copy: "Text us at 9pm, email us on a Sunday. You will hear back from the person who actually knows the answer, signed with a real name, not a call-center script.",
  },
  {
    icon: Zap,
    title: "Trade-Ins That Move",
    copy: "Send your VIN and get a firm written offer back inside twenty minutes, backed by real regional market data and a five-minute walkaround, not a week of silence.",
  },
  {
    icon: Sparkles,
    title: "The Hunt Is Half The Fun",
    copy: "We built My Garage so you can save trucks, compare specs, and let a search sit overnight without losing your place. Shopping for a vehicle should not feel like homework, so we stopped treating it like homework.",
  },
];

const DEPARTMENT_TONE: Record<TeamMember["department"], "ink" | "charge" | "volt" | "outline"> = {
  Leadership: "ink",
  Sales: "charge",
  Finance: "volt",
  Service: "outline",
};

const FEATURED_TESTIMONIAL_IDS = ["t1", "t4", "t7"];

export default function AboutPage() {
  const featuredTestimonials = testimonials.filter((t) => FEATURED_TESTIMONIAL_IDS.includes(t.id));

  return (
    <>
      {/* 1. MANIFESTO HERO */}
      <section className="relative overflow-hidden bg-storm text-paper">
        <Container className="relative flex flex-col gap-10 py-20 sm:py-28 lg:py-32">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-paper/20 px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.2em] text-volt">
            This Is Thunder
          </span>
          <h1 className="text-balance max-w-4xl font-display text-6xl font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            Don&rsquo;t Dream It.
            <br />
            Drive It.
          </h1>
          <p className="text-balance max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">
            We do not sell someday. Someday you will get a fair price. Someday they will call you
            back. Someday you will finally get the truck. Thunder CDJR was built to kill
            &ldquo;someday&rdquo; &mdash; every price is honest the first time you see it, every
            question gets a real answer the same day you ask it, and every vehicle on this lot is
            ready to drive today, not eventually. That is not a slogan we hung on the wall. It is
            the only way we know how to run a dealership.
          </p>
          <div className="grid grid-cols-1 gap-4 border-t-2 border-ink-line pt-8 sm:grid-cols-3">
            {MANIFESTO_LINES.map((line) => (
              <p
                key={line}
                className="font-display text-sm font-bold uppercase leading-snug tracking-wide text-volt sm:text-base"
              >
                {line}
              </p>
            ))}
          </div>
        </Container>
      </section>

      {/* 2. HISTORY TIMELINE */}
      <section className="bg-paper py-20 sm:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="How We Got Here"
            title="Twenty-Two Years, One Straight Line"
            description="Thunder CDJR did not arrive with a marketing plan. It arrived with a garage, a handshake, and a stubborn refusal to run a dealership the way everyone said a dealership had to run."
          />
          <div className="flex flex-col">
            {TIMELINE.map((item, i) => (
              <div key={item.year} className="flex gap-6 sm:gap-8">
                <div className="flex flex-col items-center">
                  <span className="flex h-4 w-4 shrink-0 rounded-full border-2 border-ink bg-volt" aria-hidden="true" />
                  {i < TIMELINE.length - 1 && <span className="w-0.5 flex-1 bg-ink-line" aria-hidden="true" />}
                </div>
                <div className={i < TIMELINE.length - 1 ? "pb-10" : ""}>
                  <p className="font-display text-2xl font-bold leading-none text-charge sm:text-3xl">
                    {item.year}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold uppercase tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/70 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="max-w-2xl border-l-2 border-volt pl-6 font-display text-base font-semibold uppercase tracking-tight text-ink sm:text-lg">
            Today: same family behind the counter, more than 15,000 households driven home, and the
            same one-page pricing sheet Ray started writing by hand in 2004.
          </p>
        </Container>
      </section>

      {/* 3. VALUES GRID */}
      <section className="bg-fog py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="What We Stand For"
            title="The Manifesto, In Practice"
            description="Anyone can put bold words on a hero banner. Here is what backs ours up, every single day on the lot."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="flex flex-col gap-4 rounded-2xl border-2 border-ink bg-paper p-6 shadow-pop"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-ink bg-volt">
                    <Icon className="h-6 w-6 text-ink" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold uppercase leading-tight text-ink">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink/70">{value.copy}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. TEAM */}
      <section className="bg-paper py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Who You'll Meet"
            title="The Faces Behind The Counter"
            description="No commission-only strangers rotating through. This is the same crew, year after year, who will actually be here when you come back."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div
                key={member.id}
                className="flex flex-col gap-3 rounded-2xl border-2 border-ink bg-paper p-6 shadow-pop"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold uppercase tracking-tight text-ink">
                      {member.name}
                    </h3>
                    <p className="text-sm font-semibold text-ink/60">{member.role}</p>
                  </div>
                  <Badge tone={DEPARTMENT_TONE[member.department]}>{member.department}</Badge>
                </div>
                <p className="text-sm leading-relaxed text-ink/70">{member.bio}</p>
                <p className="mt-auto flex items-center gap-2 border-t border-mist pt-3 text-xs font-semibold uppercase tracking-wide text-ink/50">
                  <Award className="h-4 w-4 text-volt-dark" aria-hidden="true" />
                  {member.yearsAtThunder} {member.yearsAtThunder === 1 ? "Year" : "Years"} At Thunder
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. COMMUNITY */}
      <section className="bg-ink py-20 text-paper sm:py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr]">
          <SectionHeading
            tone="light"
            eyebrow="In The Community"
            title="The Thunder Ignition Fund"
            description="Riverbend kept this dealership running for two decades. The Ignition Fund is how we keep showing up for it."
          />
          <div className="flex flex-col gap-6 text-mist">
            <p className="leading-relaxed">
              Every spring, the Ignition Fund awards two $2,500 scholarships to graduating seniors
              from Riverbend High and Cottonwood Flats High headed into an automotive technology,
              diesel mechanics, or ASE-track program. There is no essay contest and no online
              voting. Students fill out one form and sit down for a real interview with Tom
              Whitfield&rsquo;s service team, the same way they would interview for a job here.
            </p>
            <p className="leading-relaxed">
              Thunder has also sponsored the Riverbend Thunderbolts youth baseball and softball
              league since 2015, covering uniforms, tournament travel, and field time for four
              teams a season, logo on the jersey or not. Every December the showroom floor clears
              out entirely for Charge Up Riverbend, our single-night coat and toy drive benefiting
              the Riverbend Community Food Bank &mdash; neighbors filled two truck beds before the
              doors even closed last winter.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-paper/20 px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wide text-volt">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                $5,000 Awarded Every Spring
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-paper/20 px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wide text-volt">
                <Trophy className="h-4 w-4" aria-hidden="true" />
                Sponsoring Since 2015
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-paper/20 px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wide text-volt">
                <Heart className="h-4 w-4" aria-hidden="true" />
                Charge Up Riverbend, Every December
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. VISIT US */}
      <section className="bg-fog py-20 sm:py-24">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-stretch">
          <div className="flex flex-col gap-8">
            <SectionHeading
              eyebrow="Come See The Lot"
              title="Visit Us In Riverbend"
              description="No appointment required to walk the lot. Bring questions, bring a trade, bring the kids to climb in the third row."
            />
            <ul className="flex flex-col gap-4 text-ink">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-charge" aria-hidden="true" />
                <span className="text-base">2100 Thunder Way, Riverbend, CA 92807</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-charge" aria-hidden="true" />
                <a href="tel:15551234587" className="text-base hover:text-charge">
                  (555) 123-4587
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-charge" aria-hidden="true" />
                <a href="mailto:hello@thundercdjr.example" className="text-base hover:text-charge">
                  hello@thundercdjr.example
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-charge" aria-hidden="true" />
                <span className="text-base">Mon&ndash;Sat 9a&ndash;8p &middot; Sun 10a&ndash;6p</span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" href="tel:15551234587">
                <Phone className="h-4 w-4" />
                Call The Lot
              </Button>
              <Button variant="outline" href="/inventory">
                Browse Inventory
              </Button>
            </div>
          </div>

          <div className="flex min-h-[280px] flex-col items-center justify-center gap-4 rounded-2xl border-2 border-ink bg-storm p-10 text-center shadow-pop">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-paper/30 bg-volt">
              <MapPin className="h-8 w-8 text-ink" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-lg font-bold uppercase tracking-wide text-paper">
                2100 Thunder Way
              </p>
              <p className="text-sm text-mist">Riverbend, CA 92807</p>
            </div>
            <p className="max-w-xs text-xs uppercase tracking-widest text-mist/70">
              Corner Of Thunder Way &amp; Route 9, Across From Riverbend Ford
            </p>
          </div>
        </Container>
      </section>

      {/* 7. TESTIMONIALS STRIP */}
      <section className="bg-paper py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Straight From Riverbend"
            title="We'll Let Our Customers Make Our Case"
            description="No actors, no stock quotes. Just people who walked in skeptical and drove home in something they actually wanted."
          />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {featuredTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex flex-col gap-4 rounded-2xl border-2 border-ink bg-paper p-6 shadow-pop"
              >
                <div className="flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4"
                      fill={i < testimonial.rating ? "var(--color-volt)" : "none"}
                      stroke="var(--color-ink)"
                    />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-ink/80">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="mt-auto border-t border-mist pt-4">
                  <p className="font-display text-sm font-bold uppercase tracking-wide text-ink">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-ink/50">
                    {testimonial.location} &middot; {testimonial.vehicle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-volt py-16 sm:py-20">
        <Container className="flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:text-left">
          <div className="flex max-w-xl flex-col gap-3">
            <h2 className="text-balance font-display text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl">
              You Know The Line By Now.
            </h2>
            <p className="text-balance text-base leading-relaxed text-ink/80 sm:text-lg">
              Twenty-two years in, it still means the same thing: stop dreaming about the drive and
              come take it.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="secondary" size="lg" href="/inventory">
              <Compass className="h-4 w-4" />
              Search Inventory
            </Button>
            <Button variant="outline" size="lg" href="/contact">
              Get In Touch
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
