import Link from "next/link";
import { Avatar } from "@/components/blog/avatar";
import { PostCover } from "@/components/blog/post-card";
import { Reveal } from "@/components/motion/reveal";
import { nudge } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";
import { formatDate, type PostSummary } from "@/lib/posts";

export function FeaturedPost({ post }: { post: PostSummary }) {
  return (
    <section data-section="Featured post" className="px-5 pb-10 tab:px-8 tab:pb-12 desk:px-10 desk:pb-16">
      <Reveal className="mx-auto max-w-[1200px]">
        <Link
          href={`/blog/${post.slug}`}
          className="group group/btn grid gap-3 rounded-[32px] bg-surface p-3 desk:grid-cols-[660fr_504fr]"
        >
          <PostCover src={post.cover} eager className="h-[460px] rounded-3xl" />
          <div className="flex flex-col gap-6 py-5 pr-8 pl-6 desk:justify-between">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <Tag tone="lime" dot="#4E6410">
                  Featured
                </Tag>
                <Tag dot={null} className="relative hairline">
                  {post.category}
                </Tag>
                <span className="type-caption whitespace-nowrap text-ink-faint">{post.readTime} min read</span>
              </div>
              <h2 className="type-display-m">{post.title}</h2>
              <p className="type-body-l text-ink-soft">{post.excerpt}</p>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Avatar initials={post.author.initials} size="md" />
                <div className="whitespace-nowrap">
                  <p className="type-label-s">{post.author.name}</p>
                  <time dateTime={post.date} className="block type-caption text-ink-soft">
                    {formatDate(post.date)}
                  </time>
                </div>
              </div>
              <span className="flex items-center gap-2 rounded-full bg-ink px-4 py-[9px] type-label-s whitespace-nowrap text-white">
                Read article
                <Icon name="arrow-up-right" size={14} className={nudge("arrow-up-right")} />
              </span>
            </div>
          </div>
        </Link>
      </Reveal>
    </section>
  );
}
