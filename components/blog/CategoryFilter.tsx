"use client";

import { useMemo, useState } from "react";
import type { BlogCategory, BlogPost } from "@/lib/types";
import BlogCard from "./BlogCard";

export default function CategoryFilter({ posts }: { posts: BlogPost[] }) {
  const categories = useMemo(() => {
    const seen = new Set<BlogCategory>();
    posts.forEach((post) => seen.add(post.category));
    return Array.from(seen);
  }, [posts]);

  const [active, setActive] = useState<BlogCategory | "All">("All");

  const filtered = active === "All" ? posts : posts.filter((post) => post.category === active);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setActive("All")}
          className={`rounded-full border-2 px-4 py-2 font-display text-xs font-bold uppercase tracking-wide transition-colors ${
            active === "All"
              ? "border-ink bg-ink text-paper shadow-pop-sm"
              : "border-ink/20 bg-paper text-ink/60 hover:border-ink hover:text-ink"
          }`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={`rounded-full border-2 px-4 py-2 font-display text-xs font-bold uppercase tracking-wide transition-colors ${
              active === category
                ? "border-ink bg-volt text-ink shadow-pop-sm"
                : "border-ink/20 bg-paper text-ink/60 hover:border-ink hover:text-ink"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center font-display text-sm uppercase tracking-wide text-ink/40">
          No posts in this category yet.
        </p>
      )}
    </div>
  );
}
