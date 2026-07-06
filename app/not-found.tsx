import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <div className="bg-storm bg-grid py-32 text-paper">
      <Container className="flex flex-col items-center gap-6 text-center">
        <p className="font-display text-8xl font-bold text-volt">404</p>
        <h1 className="font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">
          That page took a detour.
        </h1>
        <p className="max-w-md text-mist">
          The page you&rsquo;re after isn&rsquo;t here &mdash; but the inventory is. Let&rsquo;s get you back on the road.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button href="/inventory" variant="primary">
            Browse Inventory
          </Button>
          <Button href="/" variant="outline" className="border-paper text-paper hover:bg-paper hover:text-ink">
            Back Home
          </Button>
        </div>
      </Container>
    </div>
  );
}
