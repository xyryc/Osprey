"use client";

import type { Ref } from "react";
import { Newsletter } from "@/components/blog/newsletter";
import { PostCard } from "@/components/blog/post-card";
import { Reveal } from "@/components/motion/reveal";
import type { PostSummary } from "@/lib/posts";

export function Posts({
  ref,
  posts,
  touched,
  emptyText,
}: {
  ref: Ref<HTMLDivElement>;
  posts: PostSummary[];
  /** True once a filter, sort or page was chosen: new results fade in instead of rising. */
  touched: boolean;
  emptyText: string;
}) {
  return (
    <section data-section="Posts" className="px-5 pt-4 pb-6 tab:px-8 desk:px-10">
      <div ref={ref} className="mx-auto flex max-w-[1200px] flex-col gap-8 tab:gap-10 desk:gap-12">
        <ul
          key={posts.map((post) => post.slug).join()}
          className={`grid items-start gap-[inherit] tab:grid-cols-3 empty:hidden ${touched ? "panel-in" : ""}`}
        >
          {posts.map((post) => {
            const card = <PostCard post={post} />;
            return touched ? (
              <li key={post.slug}>{card}</li>
            ) : (
              <Reveal as="li" key={post.slug}>
                {card}
              </Reveal>
            );
          })}
        </ul>
        <p role="status" className={posts.length ? "sr-only" : "panel-in py-12 text-center type-body-s opacity-60"}>
          {posts.length ? "" : emptyText}
        </p>
        <Newsletter />
      </div>
    </section>
  );
}
