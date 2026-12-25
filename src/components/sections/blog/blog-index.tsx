"use client";

import { useRef, useState, type ReactNode } from "react";
import { scrollToY } from "@/components/motion/site-motion";
import { formatDate, type PostSummary } from "@/lib/posts";
import { Filters, type CategoryFilter, type Sort } from "./filters";
import { Header } from "./header";
import { Pagination } from "./pagination";
import { Posts } from "./posts";

const PER_PAGE = 3;

const compare: Record<Sort, (a: PostSummary, b: PostSummary) => number> = {
  Newest: (a, b) => b.date.localeCompare(a.date),
  Oldest: (a, b) => a.date.localeCompare(b.date),
  "A–Z": (a, b) => a.title.localeCompare(b.title),
};

/** Every word of the query must appear somewhere on the card. */
function matchesSearch(post: PostSummary, search: string) {
  const text = [
    post.category,
    `${post.readTime} min read`,
    post.title,
    post.excerpt,
    post.author.name,
    formatDate(post.date),
  ]
    .join(" ")
    .toLowerCase();
  return search
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

const matchesCategory = (post: PostSummary, category: CategoryFilter) =>
  category === "All posts" || category === post.category || category === `${post.category}s`;

/** Owns search, category, sort and page, and renders every blog index section between nav and footer. */
export function BlogIndex({ posts, featured }: { posts: PostSummary[]; featured: ReactNode }) {
  const [query, setQuery] = useState({
    search: "",
    category: "All posts" as CategoryFilter,
    sort: "Newest" as Sort,
    page: 1,
  });
  const [touched, setTouched] = useState(false);
  const grid = useRef<HTMLDivElement>(null);

  const update = (change: Partial<typeof query>) => {
    setTouched(true);
    setQuery((current) => ({ ...current, page: 1, ...change }));
  };

  const search = query.search.trim();
  const results = posts
    .filter((post) => matchesSearch(post, search) && matchesCategory(post, query.category))
    .sort(compare[query.sort]);
  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));

  const goToPage = (page: number) => {
    update({ page });
    if (grid.current) scrollToY(grid.current.getBoundingClientRect().top + scrollY - 160, 1);
  };

  return (
    <>
      <Header search={query.search} onSearch={(value) => update({ search: value })} />
      {featured}
      <Filters
        category={query.category}
        onCategory={(category) => update({ category })}
        sort={query.sort}
        onSort={(sort) => update({ sort })}
      />
      <Posts
        ref={grid}
        posts={results.slice((query.page - 1) * PER_PAGE, query.page * PER_PAGE)}
        touched={touched}
        emptyText={search ? `No posts match “${search}”.` : "No posts in this category yet."}
      />
      <Pagination page={query.page} pages={pages} onPage={goToPage} />
    </>
  );
}
