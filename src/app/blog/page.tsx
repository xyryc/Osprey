import type { Metadata } from "next";
import { BlogIndex } from "@/components/sections/blog/blog-index";
import { FeaturedPost } from "@/components/sections/blog/featured-post";
import { featuredPost, postSummaries } from "@/lib/posts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Blog — Playbooks, research and fresh ideas | ${site.name}`,
  description: `Outbound playbooks, original research and product notes from the ${site.name} team.`,
};

export default function BlogPage() {
  return (
    <BlogIndex
      posts={postSummaries.filter((post) => post.slug !== featuredPost.slug)}
      featured={<FeaturedPost post={featuredPost} />}
    />
  );
}
