import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { blogPosts } from "@/data/blog";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import BlogCard from "@/components/blog/BlogCard";
import BlogHeroGraphic from "@/components/blog/BlogHeroGraphic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const related = blogPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const pullQuoteIndex = post.content.length > 2 ? Math.floor(post.content.length / 2) : -1;

  return (
    <>
      <div className="border-b-2 border-ink">
        <BlogHeroGraphic
          seed={post.graphicSeed}
          className="h-56 w-full object-cover sm:h-72 lg:h-[26rem]"
        />
      </div>

      <article className="bg-paper py-12 sm:py-16">
        <Container className="flex flex-col gap-8">
          <Link
            href="/blog"
            className="inline-flex w-fit items-center gap-2 font-display text-xs font-bold uppercase tracking-wide text-ink/50 transition-colors hover:text-charge"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back To The Blog
          </Link>

          <div className="flex max-w-3xl flex-col gap-4">
            <Badge tone="volt">{post.category}</Badge>
            <h1 className="text-balance font-display text-3xl font-bold uppercase leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink/50">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" />
                {post.author}, {post.authorRole}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {formattedDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.readTimeMinutes} min read
              </span>
            </div>
          </div>

          <div className="flex max-w-3xl flex-col gap-6">
            {post.content.map((paragraph, index) =>
              index === pullQuoteIndex ? (
                <blockquote
                  key={index}
                  className="border-l-4 border-volt py-1 pl-6 font-display text-xl italic leading-snug text-ink sm:text-2xl"
                >
                  {paragraph}
                </blockquote>
              ) : (
                <p key={index} className="text-base leading-relaxed text-ink/75">
                  {paragraph}
                </p>
              ),
            )}
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section className="border-t-2 border-ink bg-fog py-14 sm:py-20">
          <Container className="flex flex-col gap-10">
            <SectionHeading eyebrow="Keep Reading" title="Related Posts" />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((relatedPost) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="bg-ink py-16 sm:py-20">
        <Container className="flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:text-left">
          <div className="flex max-w-xl flex-col gap-3">
            <h2 className="text-balance font-display text-3xl font-bold uppercase tracking-tight text-paper sm:text-4xl">
              Ready To Stop Reading And Start Driving?
            </h2>
            <p className="text-balance text-base leading-relaxed text-paper/70 sm:text-lg">
              Every truck, Jeep, and Ram on our lot is one test drive away from being yours.
            </p>
          </div>
          <Button variant="primary" size="lg" href="/inventory">
            Search Inventory
          </Button>
        </Container>
      </section>
    </>
  );
}
