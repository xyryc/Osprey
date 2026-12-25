import { Newsletter } from "@/components/blog/newsletter";
import { PostCard } from "@/components/blog/post-card";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { ButtonLink } from "@/components/ui/button";
import type { PostSummary } from "@/lib/posts";

export function Related({ posts }: { posts: PostSummary[] }) {
  return (
    <section data-section="Related" className="px-5 py-16 tab:px-8 tab:py-20 desk:px-10 desk:py-24">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <div className="flex items-end justify-between">
          <Words as="h2" delay={0} className="type-display-m whitespace-nowrap">
            Keep <em className="tab:text-[48px] tab:tracking-[-0.01em]">reading</em>
          </Words>
          <Reveal delay={0.08}>
            <ButtonLink
              href="/blog"
              variant="white"
              size="sm"
              icon="arrow-up-right"
              className="relative hairline after:border-line-strong"
            >
              All articles
            </ButtonLink>
          </Reveal>
        </div>
        <ul className="grid auto-rows-fr items-start gap-6 tab:grid-cols-3">
          {posts.map((post) => (
            <Reveal as="li" key={post.slug}>
              <PostCard post={post} variant="compact" />
            </Reveal>
          ))}
        </ul>
        <Newsletter delay={0.16} />
      </div>
    </section>
  );
}
