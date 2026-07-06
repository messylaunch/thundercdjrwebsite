import { Award, Car, Handshake, Home, MessageSquareText, Phone, Star, Users, Zap } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import VehicleCard from "@/components/VehicleCard";
import BlogCard from "@/components/blog/BlogCard";
import HeroSearch from "@/components/home/HeroSearch";
import { inventory } from "@/data/inventory";
import { blogPosts } from "@/data/blog";
import { testimonials } from "@/data/testimonials";

const FEATURED_COUNT = 8;

function getFeaturedVehicles() {
  const employeePicks = inventory.filter((v) => v.badges.includes("Employee Pick"));
  const newArrivals = inventory.filter(
    (v) => !v.badges.includes("Employee Pick") && v.badges.includes("New Arrival"),
  );
  const rest = inventory.filter(
    (v) => !v.badges.includes("Employee Pick") && !v.badges.includes("New Arrival"),
  );
  return [...employeePicks, ...newArrivals, ...rest].slice(0, FEATURED_COUNT);
}

function getRecentPosts() {
  return [...blogPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);
}

const VALUE_PROPS = [
  {
    icon: Handshake,
    title: "Straight Talk On Price",
    copy: "Every vehicle wears one honest number. No sticker-shock reveal after an hour at the desk, no disappearing act to “check with a manager.” What you see is what you sign.",
  },
  {
    icon: MessageSquareText,
    title: "Real Answers, By Text Or Email",
    copy: "Got a question at 9pm? Send it. You'll get a straight answer from someone who actually works the lot, not a script or a bot.",
  },
  {
    icon: Zap,
    title: "Trade-Ins That Don't Drag",
    copy: "Send your VIN, get a firm written offer fast, backed by real market data and a quick look at the vehicle. No week-long waiting game.",
  },
  {
    icon: Home,
    title: "Family-Owned, Riverbend Built",
    copy: "Ray Ferris opened this lot in a two-bay garage and still answers his own phone. Two decades later, it's still a family business, not a franchise script.",
  },
];

export default function HomePage() {
  const featuredVehicles = getFeaturedVehicles();
  const recentPosts = getRecentPosts();
  const featuredTestimonials = testimonials.slice(0, 3);
  const avgRating = testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length;

  const stats = [
    { icon: Car, value: `${inventory.length}+`, label: "Vehicles In Stock" },
    { icon: Star, value: `${avgRating.toFixed(1)}/5`, label: "Average Customer Rating" },
    { icon: Award, value: "22", label: "Years In Riverbend" },
    { icon: Users, value: "15,000+", label: "Families Served" },
  ];

  return (
    <>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-storm text-paper">
        <Container className="relative flex flex-col gap-14 py-20 sm:py-28 lg:py-32">
          <div className="flex max-w-3xl flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-paper/20 px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.2em] text-volt">
              Riverbend, CA &middot; Family Owned Since 2004
            </span>
            <h1 className="text-balance font-display text-6xl font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
              Don&rsquo;t Dream It.
              <br />
              Drive It.
            </h1>
            <p className="text-balance max-w-xl text-lg leading-relaxed text-mist sm:text-xl">
              Thunder Chrysler Dodge Jeep Ram cuts the sales-floor noise. Straight prices, straight
              answers, and a lot that&rsquo;s ready to move the second you are.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button variant="primary" size="lg" href="/inventory">
                Search All Inventory
              </Button>
              <a
                href="tel:15551234587"
                className="inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-paper hover:text-volt"
              >
                <Phone className="h-4 w-4" />
                Or Call (555) 123-4587
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-display text-sm font-bold uppercase tracking-widest text-volt">
              Start Your Search
            </p>
            <HeroSearch />
          </div>

          <div className="grid grid-cols-2 gap-6 border-t-2 border-ink-line pt-8 sm:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-6 w-6 shrink-0 text-volt" aria-hidden="true" />
                  <div>
                    <p className="font-display text-2xl font-bold leading-none">{stat.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-wide text-mist">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 2. FEATURED INVENTORY */}
      <section className="bg-paper py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Fresh On The Lot"
              title="Featured Inventory"
              description="Employee picks and new arrivals, updated as trucks roll off the transport."
            />
            <Button variant="secondary" href="/inventory" className="shrink-0">
              View Full Inventory
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </Container>
      </section>

      {/* 3. WHY THUNDER */}
      <section className="bg-fog py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Why Thunder"
            title="A Dealership That Skips The Games"
            description="Zero-pressure isn't a slogan on our wall. It's how every deal actually runs."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PROPS.map((prop) => {
              const Icon = prop.icon;
              return (
                <div
                  key={prop.title}
                  className="flex flex-col gap-4 rounded-2xl border-2 border-ink bg-paper p-6 shadow-pop"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-ink bg-volt">
                    <Icon className="h-6 w-6 text-ink" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold uppercase leading-tight text-ink">
                    {prop.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink/70">{prop.copy}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. BRAND STORY TEASER */}
      <section className="bg-ink py-20 text-paper sm:py-24">
        <Container className="flex flex-col items-center gap-6 text-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-volt px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.15em] text-ink">
            Our Story
          </span>
          <h2 className="text-balance max-w-3xl font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
            We Built Thunder On One Idea: Stop Waiting And Start Driving.
          </h2>
          <p className="text-balance max-w-2xl text-lg leading-relaxed text-mist">
            This town didn&rsquo;t need another lot playing games with the price tag. It needed one
            that tells the truth, moves at your speed, and treats every vehicle here like it&rsquo;s
            already yours the second you decide it is.
          </p>
          <Button variant="primary" size="lg" href="/about">
            Read Our Story
          </Button>
        </Container>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="bg-paper py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="From The Driver's Seat"
            title="What Riverbend Is Saying"
            description="Real customers, real deals, zero script."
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

      {/* 6. BLOG TEASER */}
      <section className="bg-fog py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="From The Blog"
              title="Straight-Talk Reads"
              description="Buying guides, model spotlights, and dealership news, written the way we actually talk."
            />
            <Button variant="outline" href="/blog" className="shrink-0">
              Read The Blog
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {recentPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>

      {/* 7. FINAL CTA */}
      <section className="bg-volt py-16 sm:py-20">
        <Container className="flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:text-left">
          <div className="flex max-w-xl flex-col gap-3">
            <h2 className="text-balance font-display text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl">
              Quit Dreaming About It. Come Drive It Today.
            </h2>
            <p className="text-balance text-base leading-relaxed text-ink/80 sm:text-lg">
              The lot&rsquo;s open, the pricing&rsquo;s plain, and the vehicle you&rsquo;ve been
              picturing is sitting right here in Riverbend.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="secondary" size="lg" href="/inventory">
              Search Inventory
            </Button>
            <Button variant="outline" size="lg" href="tel:15551234587">
              <Phone className="h-4 w-4" />
              Call Or Text
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
