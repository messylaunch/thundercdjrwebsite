import type { Testimonial, TeamMember, FAQ } from "@/lib/types";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Maria Delgado",
    location: "Riverbend, CA",
    vehicle: "2025 Jeep Grand Cherokee",
    quote:
      "I walked in expecting the usual back-and-forth over the sticker price. Dana pulled up the no-haggle number, showed me the breakdown line by line, and that was that. Whole thing took less time than my lunch break used to.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Tom Whitfield",
    location: "Cottonwood Flats, CA",
    vehicle: "2024 Ram 1500 Laramie",
    quote:
      "My old truck died on a Friday and I needed something by Monday for a job site in Bakersfield. Marcus had three trucks pulled around back before I even finished my coffee, and the finance paperwork was done in under an hour. Didn't feel rushed, just efficient.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Priya Anand",
    location: "Riverbend, CA",
    vehicle: "2023 Chrysler Pacifica",
    quote:
      "We test drove minivans at two other lots first. Thunder was the only place that let our twins climb around in the third row for as long as they wanted instead of hovering over us. That, plus they beat the other dealer's trade offer by $1,400 on our old Odyssey.",
    rating: 5,
  },
  {
    id: "t4",
    name: "James O'Connell",
    location: "Sutter's Crossing, CA",
    vehicle: "2022 Jeep Wrangler Rubicon",
    quote:
      "Bought my Rubicon here two years ago and still bring it back for service because the advisor actually remembers what I did to the suspension last time. Small thing, but it matters when you've got aftermarket parts on a rig.",
    rating: 5,
  },
  {
    id: "t5",
    name: "Destiny Marks",
    location: "Lake Nadine, CA",
    vehicle: "2025 Dodge Durango GT",
    quote:
      "My credit wasn't great after a rough year. Instead of the runaround I got at a dealership in Fresno, the finance office at Thunder laid out two real options with real numbers and let me pick without any pressure. Drove home in the Durango the same day.",
    rating: 4,
  },
  {
    id: "t6",
    name: "Hector Salgado",
    location: "Palm Junction, CA",
    vehicle: "2024 Ram 2500 Power Wagon",
    quote:
      "I called ahead about towing capacity for my horse trailer and the guy on the phone knew the payload numbers off the top of his head, no transferring me around. Showed up, the truck he'd set aside matched exactly what he described.",
    rating: 5,
  },
  {
    id: "t7",
    name: "Linda Choi",
    location: "Ashgrove, CA",
    vehicle: "2023 Jeep Compass",
    quote:
      "This was my first time buying a car without my dad doing the talking for me. Nobody tried to steer me toward extra packages I didn't ask about, and when I said I wanted to think it over, they let me leave without the usual manager 'one more offer' routine.",
    rating: 5,
  },
  {
    id: "t8",
    name: "Andre Baptiste",
    location: "Mesa Verde Estates, CA",
    vehicle: "2024 Dodge Charger R/T",
    quote:
      "The Charger I wanted had already sold by the time I called, but they tracked one down from a sister lot near Modesto and had it here in three days at the same price we'd agreed on. Only ding is the finance office ran a little behind on a Saturday, but they comped my oil change for the wait.",
    rating: 4,
  },
];

export const team: TeamMember[] = [
  {
    id: "m1",
    name: "Casey Ferris",
    role: "General Manager",
    department: "Leadership",
    bio: "Casey grew up sweeping the service bay floor for her dad and now runs the whole operation. She still walks the lot every morning before the gates open, because she'd rather catch a problem herself than hear about it from a customer.",
    yearsAtThunder: 14,
  },
  {
    id: "m2",
    name: "Ray Ferris",
    role: "Owner & Dealer Principal",
    department: "Leadership",
    bio: "Ray opened Thunder CDJR in a two-bay garage on Route 9 and built it into what it is one honest deal at a time. He still answers his own phone, and he'll tell you flat out if a car on the lot isn't right for you.",
    yearsAtThunder: 22,
  },
  {
    id: "m3",
    name: "Dana Reyes",
    role: "Senior Sales Consultant",
    department: "Sales",
    bio: "Dana has sold everything from work trucks to Wranglers headed for the trailhead, and she matches people to vehicles instead of vehicles to quotas. Ask her about torque specs and she'll actually know the answer.",
    yearsAtThunder: 9,
  },
  {
    id: "m4",
    name: "Marcus Ibe",
    role: "Sales Consultant",
    department: "Sales",
    bio: "Marcus came from a logistics background before switching to sales, which is why he's the one who can tell you exactly when a truck you want is rolling off the transport. He keeps a running list of what every regular customer drives.",
    yearsAtThunder: 4,
  },
  {
    id: "m5",
    name: "Priya Anand",
    role: "Finance Manager",
    department: "Finance",
    bio: "Priya spent six years at a regional credit union before joining Thunder, and she brings that same straight-math approach to every deal. She'd rather walk you through two honest options than bury you in one confusing one.",
    yearsAtThunder: 7,
  },
  {
    id: "m6",
    name: "Tom Whitfield",
    role: "Service Manager",
    department: "Service",
    bio: "Tom has turned wrenches on Mopar engines since before most of his techs were born, and he still gets under a hood himself when a job is tricky. He built the service department's habit of calling customers by name, not ticket number.",
    yearsAtThunder: 18,
  },
];

export const faqs: FAQ[] = [
  {
    question: "Do I actually have to negotiate on price?",
    answer:
      "No. Every vehicle on our lot carries a plain-language, no-haggle price that already reflects our best number, so you're not stuck guessing whether someone else got a better deal. If a manufacturer incentive or loyalty rebate applies, we'll show you exactly how it changes the number, not bury it in fine print.",
    category: "Buying",
  },
  {
    question: "Can I reserve a vehicle before it's officially on the lot?",
    answer:
      "Yes. If a vehicle is inbound on a transport or still in transit from the factory, you can put down a fully refundable deposit to hold it. We'll text you photos and a walkaround the moment it clears our gate, before it's ever listed publicly.",
    category: "Buying",
  },
  {
    question: "What's the difference between your New, Used, and Certified Pre-Owned vehicles?",
    answer:
      "New is self-explanatory. Used means it passed our 110-point safety inspection but doesn't carry the manufacturer's extended CPO warranty. Certified Pre-Owned means it cleared that same inspection plus the factory certification process, so it comes with the manufacturer-backed warranty and roadside assistance on top.",
    category: "Buying",
  },
  {
    question: "What credit score do I need to get approved?",
    answer:
      "There's no single cutoff. We work with a wide network of lenders, from prime credit unions to second-chance programs, so we've financed deals across a broad range of credit histories. Send us your situation honestly and we'll tell you straight what's realistic before you ever set foot on the lot.",
    category: "Financing",
  },
  {
    question: "Can I get pre-approved before I visit?",
    answer:
      "Yes, call or text our finance office and we'll run numbers over the phone in most cases the same day. Having a pre-approval in hand also gives you a real number to compare if you're shopping around, and it doesn't cost you anything to ask.",
    category: "Financing",
  },
  {
    question: "Do you offer financing on used and certified vehicles too?",
    answer:
      "Absolutely, our lenders finance new, used, and certified pre-owned vehicles alike, though terms and rates vary by vehicle age and mileage. Certified vehicles typically qualify for the same promotional rates as new ones because of the manufacturer backing.",
    category: "Financing",
  },
  {
    question: "Do I have to have bought my car here to get it serviced?",
    answer:
      "Not at all. We service any Chrysler, Dodge, Jeep, or Ram regardless of where you bought it, and plenty of our regulars drive in from well outside Riverbend just for our service bay. Factory-trained technicians and OEM parts either way.",
    category: "Service",
  },
  {
    question: "How long does a routine service visit take?",
    answer:
      "Most oil changes and multi-point inspections run 45 minutes to an hour, and we'll give you a real time estimate when you check in, not a vague 'a couple hours.' If a job is going to take longer, like a transmission service or a recall repair, we'll say so up front and get you a loaner if you need to keep moving.",
    category: "Service",
  },
  {
    question: "How do you determine my trade-in value?",
    answer:
      "We run your VIN through current regional market data, then a technician does a quick in-person inspection to confirm condition and mileage against that number. You'll get a firm written offer good for seven days, whether or not you end up buying from us.",
    category: "Trade-In",
  },
  {
    question: "Can I trade in a car I still owe money on?",
    answer:
      "Yes, this is common and we handle it regularly. We'll pay off your existing loan directly as part of the transaction, and if your trade is worth more than what you owe, that difference rolls into your new deal as equity. If you owe more than it's worth, we'll show you honestly how that gap affects your next payment before you sign anything.",
    category: "Trade-In",
  },
];
