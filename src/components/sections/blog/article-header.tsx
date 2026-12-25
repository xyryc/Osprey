import Link from "next/link";
import { Avatar } from "@/components/blog/avatar";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Icon } from "@/components/ui/icon";
import { formatDate, type PostSummary } from "@/lib/posts";

export function ArticleHeader({ post }: { post: PostSummary }) {
  return (
    <section data-section="Article header" className="px-5 pt-12 pb-10 tab:px-8 desk:px-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-6 text-center">
        <Reveal on="load" delay={0.15}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 type-label-s text-ink-soft">
            <Link href="/blog" className="link-fade">
              Blog
            </Link>
            <Icon name="chevron-right" size={12} className="text-ink-faint" />
            <Link href="/blog" className="link-fade">
              {post.category}
            </Link>
          </nav>
        </Reveal>
        <Words
          as="h1"
          on="load"
          delay={0.23}
          className="title-block max-w-[1080px] type-display-l desk:text-[88px] desk:leading-[91.96px] desk:tracking-[-0.02em]"
        >
          {post.title}
        </Words>
        <Reveal as="p" on="load" delay={0.31} className="max-w-[640px] type-body-l text-ink-soft">
          {post.excerpt}
        </Reveal>
        <Reveal
          on="load"
          delay={0.39}
          className="flex w-[173px] flex-col items-center gap-2.5 text-left whitespace-nowrap"
        >
          <div className="flex w-[147px] items-center gap-3.5">
            <Avatar initials={post.author.initials} size="lg" />
            <div>
              <p className="type-label-m">{post.author.name}</p>
              <p className="type-caption text-ink-soft">{post.author.role}</p>
            </div>
          </div>
          <p className="grid w-full grid-cols-[86px_18px_max-content] pl-px type-body-s text-ink-soft">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden>·</span>
            <span>{post.readTime} min read</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
