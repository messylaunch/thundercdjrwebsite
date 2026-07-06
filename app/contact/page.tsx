import type { Metadata } from "next";
import {
  Clock,
  DollarSign,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Settings,
  ShoppingBag,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { faqs } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Thunder CDJR's sales, service, and finance departments in Riverbend, CA by phone, text, or email, plus hours and directions.",
};

interface DepartmentContact {
  icon: typeof ShoppingBag;
  name: string;
  blurb: string;
  phone: string;
  phoneHref: string;
  smsHref: string;
  email: string;
}

const DEPARTMENTS: DepartmentContact[] = [
  {
    icon: ShoppingBag,
    name: "Sales",
    blurb:
      "Questions about a vehicle on the lot, a trade-in, or something we don't have yet. Text us a stock number and we'll pull it around.",
    phone: "(555) 123-4587",
    phoneHref: "tel:15551234587",
    smsHref: `sms:15551234587?body=${encodeURIComponent("Hi Thunder CDJR Sales, I have a question about a vehicle:")}`,
    email: "sales@thundercdjr.example",
  },
  {
    icon: Settings,
    name: "Service",
    blurb:
      "Schedule a repair, ask about a recall, or get a straight time estimate before you drive in. Factory-trained techs, OEM parts.",
    phone: "(555) 123-4588",
    phoneHref: "tel:15551234588",
    smsHref: `sms:15551234588?body=${encodeURIComponent("Hi Thunder CDJR Service, I'd like to schedule an appointment:")}`,
    email: "service@thundercdjr.example",
  },
  {
    icon: DollarSign,
    name: "Finance",
    blurb:
      "Get pre-approved, ask about lease-versus-buy, or start your application. Real numbers, no runaround.",
    phone: "(555) 123-4589",
    phoneHref: "tel:15551234589",
    smsHref: `sms:15551234589?body=${encodeURIComponent("Hi Thunder CDJR Finance, I'd like to talk about financing:")}`,
    email: "finance@thundercdjr.example",
  },
];

const GENERAL_FAQ_QUESTIONS = [
  "Do I actually have to negotiate on price?",
  "What credit score do I need to get approved?",
  "Do I have to have bought my car here to get it serviced?",
  "How do you determine my trade-in value?",
];

const generalFaqs = GENERAL_FAQ_QUESTIONS.map((q) => faqs.find((f) => f.question === q)).filter(
  (f): f is (typeof faqs)[number] => Boolean(f),
);

export default function ContactPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-storm text-paper">
        <Container className="relative flex flex-col gap-6 py-20 sm:py-24 lg:py-28">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-paper/20 px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.2em] text-volt">
            Contact
          </span>
          <h1 className="text-balance max-w-3xl font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Talk To A Real Person, Today
          </h1>
          <p className="text-balance max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">
            No hold music, no ticket numbers. Text or call the department you need and you&rsquo;ll
            hear back from someone who actually knows the answer.
          </p>
        </Container>
      </section>

      {/* DEPARTMENT CARDS */}
      <section className="bg-paper py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Departments"
            title="Reach The Right Team Directly"
            description="Every department answers its own phone and its own inbox &mdash; nobody gets transferred around."
          />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {DEPARTMENTS.map((dept) => (
              <div
                key={dept.name}
                className="flex flex-col gap-5 rounded-2xl border-2 border-ink bg-paper p-7 shadow-pop"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-volt">
                  <dept.icon className="h-6 w-6 text-ink" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-ink">
                    {dept.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{dept.blurb}</p>
                </div>
                <div className="mt-auto flex flex-col gap-3">
                  <Button variant="primary" href={dept.smsHref} className="w-full">
                    <MessageSquareText className="h-4 w-4" /> Text {dept.name}
                  </Button>
                  <Button variant="outline" href={dept.phoneHref} className="w-full">
                    <Phone className="h-4 w-4" /> {dept.phone}
                  </Button>
                  <a
                    href={`mailto:${dept.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-transparent px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide text-ink/60 underline decoration-2 underline-offset-4 transition-colors hover:text-charge"
                  >
                    <Mail className="h-3.5 w-3.5" /> {dept.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* HOURS / LOCATION / MAP */}
      <section className="bg-ink py-20 text-paper sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="Visit The Lot"
              title="2100 Thunder Way"
              tone="light"
            />
            <ul className="flex flex-col gap-4">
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

      {/* GENERAL FAQ TEASER */}
      <section className="bg-fog py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Quick Answers"
            title="Before You Reach Out"
            description="A few things people usually ask before they call. If yours isn't here, that's what the departments above are for."
            align="center"
            className="mx-auto"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {generalFaqs.map((faq) => (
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
    </>
  );
}
