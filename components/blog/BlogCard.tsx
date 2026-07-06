import Link from "next/link";
import type { BlogPost } from "@/lib/types";
import BlogHeroGraphic from "./BlogHeroGraphic";
import Badge from "../ui/Badge";

export default function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex overflow-hidden rounded-2xl border-2 border-ink bg-paper transition-transform hover:-translate-y-1 ${
        featured ? "flex-col lg:flex-row" : "flex-col"
      }`}
    >
      <div className={`relative overflow-hidden border-ink ${featured ? "border-b-2 lg:w-1/2 lg:border-b-0 lg:border-r-2" : "border-b-2"}`}>
        <BlogHeroGraphic seed={post.graphicSeed} className={featured ? "h-full w-full object-cover" : "aspect-[16/9] w-full"} />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2">
          <Badge tone="volt">{post.category}</Badge>
          <span className="text-xs text-ink/50">{post.readTimeMinutes} min read</span>
        </div>
        <h3 className={`font-display font-bold uppercase leading-tight text-ink group-hover:text-charge ${featured ? "text-2xl lg:text-3xl" : "text-lg"}`}>
          {post.title}
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-ink/70">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-2 text-xs text-ink/50">
          <span>{post.author}</span>
          <span>
            {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </span>
        </div>
      </div>
    </Link>
  );
}
