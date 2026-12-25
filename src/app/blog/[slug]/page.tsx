import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/sections/blog/article-body";
import { ArticleHeader } from "@/components/sections/blog/article-header";
import { HeroArt } from "@/components/sections/blog/hero-art";
import { Related } from "@/components/sections/blog/related";
import { getPost, posts, relatedPosts } from "@/lib/posts";
import { site } from "@/lib/site";

// Every article is prerendered; any other address is a real 404.
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return { title: `${post.title} | ${site.name} Blog`, description: post.excerpt };
}

export default async function ArticlePage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <article>
        <ArticleHeader post={post} />
        <HeroArt src={post.cover} alt={post.coverAlt} />
        <ArticleBody title={post.title} blocks={post.body} />
      </article>
      <Related posts={relatedPosts(post.slug)} />
    </>
  );
}
