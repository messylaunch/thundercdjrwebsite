import type { Metadata } from "next";
import { blogPosts } from "@/data/blog";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogCard from "@/components/blog/BlogCard";
import CategoryFilter from "@/components/blog/CategoryFilter";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Buying guides, model spotlights, dealership news, and community stories from Thunder CDJR in Riverbend, CA.",
};

export default function BlogIndexPage() {
  const featured = blogPosts.find((post) => post.featured) ?? blogPosts[0];
  const rest = blogPosts.filter((post) => post.slug !== featured.slug);

  return (
    <>
      <section className="border-b-2 border-ink bg-storm py-16 text-paper sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Thunder Blog"
            title="Straight-Talk Reads"
            description="Buying guides, model spotlights, dealership news, and community stories, written the way we actually talk."
            tone="light"
          />
        </Container>
      </section>

      <section className="bg-paper py-14 sm:py-16">
        <Container className="flex flex-col gap-4">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ink/40">
            Featured
          </span>
          <BlogCard post={featured} featured />
        </Container>
      </section>

      <section className="bg-fog py-14 sm:py-20">
        <Container>
          <CategoryFilter posts={rest} />
        </Container>
      </section>
    </>
  );
}
