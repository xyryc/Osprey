import Link from "next/link";
import type { ReactNode } from "react";
import { Avatar } from "@/components/blog/avatar";
import { Tag } from "@/components/ui/tag";
import { formatDate, type PostSummary } from "@/lib/posts";

const variants = {
  /** Blog index grid. */
  grid: {
    gap: "gap-[18px]",
    cover: "h-[237px] rounded-[22px] tab:h-[230px] tab:rounded-[21px] desk:h-[260px] desk:rounded-3xl",
    details: true,
    date: true,
  },
  /** Home page resources row. */
  feature: {
    gap: "gap-5",
    cover: "h-[207px] rounded-[22px] tab:h-[203px] tab:max-w-[344px] tab:rounded-[21px] desk:h-[230px] desk:max-w-none desk:rounded-3xl",
    details: true,
    date: false,
  },
  /** "Keep reading" under an article. */
  compact: {
    gap: "gap-4",
    cover: "h-60 rounded-3xl",
    details: false,
    date: false,
  },
} as const;

export function PostCard({
  post,
  variant = "grid",
  avatar,
  className = "",
}: {
  post: PostSummary;
  variant?: keyof typeof variants;
  /** Replaces the default author disc. */
  avatar?: ReactNode;
  className?: string;
}) {
  const look = variants[variant];
  const cover = variant === "grid" && post.tallCover ? "h-[260px] rounded-3xl" : look.cover;

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex flex-col items-start transition-[translate] duration-500 ease-out-quint hover:-translate-y-1 ${look.gap} ${className}`}
    >
      <PostCover src={post.cover} className={`w-full ${cover}`} />
      <div className="flex items-center gap-2">
        <Tag dot={null} className="relative hairline">
          {post.category}
        </Tag>
        {look.details && <span className="type-caption text-ink-faint">{post.readTime} min read</span>}
      </div>
      <h3 className="type-heading-m">{post.title}</h3>
      {look.details && <p className="type-body-s text-ink-soft">{post.excerpt}</p>}
      <div className="flex items-center gap-2">
        {avatar ?? <Avatar initials={post.author.initials} size={variant === "feature" ? "caption" : "sm"} />}
        <span className="type-label-s">{post.author.name}</span>
        {look.date && (
          <time dateTime={post.date} className="type-caption text-ink-faint">
            · {formatDate(post.date)}
          </time>
        )}
      </div>
    </Link>
  );
}

/** Photo that slowly zooms when the surrounding `group` link is hovered. */
export function PostCover({ src, eager, className = "" }: { src: string; eager?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        loading={eager ? "eager" : "lazy"}
        className="size-full object-cover transition-[scale] duration-[1100ms] ease-out-quint group-hover:scale-[1.045]"
      />
    </div>
  );
}
