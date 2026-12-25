import Link from "next/link";
import { PostCard } from "@/components/blog/post-card";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Dot, Tag } from "@/components/ui/tag";
import { getPost } from "@/lib/posts";
import { Initials, type InitialsTone } from "./initials";

const highlights: { slug: string; tone: InitialsTone }[] = [
  { slug: "how-9000-deals-actually-started", tone: "violet" },
  { slug: "build-an-icp-your-team-uses", tone: "coral" },
  { slug: "revops-and-sales-one-source-of-truth", tone: "blue" },
];

const highlightedPosts = highlights.flatMap(({ slug, tone }) => {
  const post = getPost(slug);
  return post ? [{ post, tone }] : [];
});

export function Resources() {
  return (
    <section
      data-section="Resources & blog"
      className="overflow-clip bg-surface px-5 py-16 tab:px-8 tab:py-20 desk:px-10 desk:py-[120px]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 tab:gap-10 desk:gap-12">
        <div className="flex flex-col items-start gap-[18px]">
          <Reveal className="flex">
            <Tag className="relative hairline">Resources</Tag>
          </Reveal>
          <Words className="max-w-[620px] type-display-m [&_em]:tracking-[-0.01em] tab:[&_em]:text-[48px]">
            <span className="block">Playbooks, research and</span>
            <span className="block">
              <em>fresh ideas</em> for revenue teams.
            </span>
          </Words>
        </div>

        <Reveal delay={0.24} className="flex flex-col gap-4 desk:flex-row desk:items-start">
          <FeaturedReport />
          <Webinar />
        </Reveal>

        <ul className="grid gap-4 tab:auto-rows-fr tab:grid-cols-2 desk:grid-cols-3">
          {highlightedPosts.map(({ post, tone }) => (
            <Reveal as="li" key={post.slug}>
              <PostCard
                post={post}
                variant="feature"
                avatar={
                  <Initials tone={tone} size={24}>
                    {post.author.initials}
                  </Initials>
                }
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FeaturedReport() {
  return (
    <article className="flex flex-col gap-8 overflow-clip rounded-[28px] bg-lime px-6 py-10 tab:px-8 desk:h-[450px] desk:flex-1 desk:flex-row desk:px-10">
      <div className="flex flex-col items-start gap-6 desk:flex-1 desk:justify-between desk:gap-0">
        <Reveal delay={0.4}>
          <Link
            href="/blog"
            className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-[5px] type-label-s transition-[translate] duration-[350ms] ease-out-quint hover:-translate-y-0.5"
          >
            <Icon name="download" size={12} />
            Free report
          </Link>
        </Reveal>
        <Reveal delay={0.4} className="flex flex-col gap-2.5">
          <h3 className="type-display-m">The 2026 State of Outbound</h3>
          <p className="type-body-m">
            We analysed 41M sales emails and 2,300 teams to find what actually books meetings this year.
          </p>
        </Reveal>
        <Reveal delay={0.4} className="pt-3">
          <ButtonLink href="/blog" icon="arrow-up-right" lift>
            Download the report
          </ButtonLink>
        </Reveal>
      </div>

      <div
        aria-hidden
        className="flex h-[370px] items-center justify-center tab:h-[405px] desk:h-full desk:w-[334px] desk:shrink-0"
      >
        <Reveal y={0} delay={0.4} className="w-full desk:w-[300px]">
          <div className="relative h-[340px] rotate-6 overflow-clip rounded-2xl bg-inverse">
            <p className="absolute top-5 left-5 type-metric-xl text-lime">2026</p>
            <p className="absolute top-[118px] left-[22px] type-heading-l text-white">
              State of
              <br />
              Outbound
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/art/group-194.svg"
              alt=""
              width={194}
              height={60}
              loading="lazy"
              className="absolute top-[222px] left-[26px]"
            />
          </div>
        </Reveal>
      </div>
    </article>
  );
}

function Webinar() {
  return (
    <Reveal
      as="article"
      delay={0.4}
      className="flex flex-col gap-6 overflow-clip rounded-[28px] bg-inverse p-8 text-white desk:w-[400px] desk:shrink-0"
    >
      <div className="flex flex-col gap-4">
        <p className="flex items-center gap-2 type-label-s text-ink-inverse-muted">
          <Dot color="#FF7A45" size={8} />
          Live webinar · Nov 19, 5 PM CET
        </p>
        <h3 className="max-w-[330px] type-heading-l">Building a signal-based outbound engine from scratch</h3>
      </div>
      <div className="flex flex-col items-start gap-5">
        <div className="flex items-center gap-2.5">
          <div className="flex">
            <Initials tone="amber" size={32}>
              DK
            </Initials>
            <Initials tone="violet" size={32}>
              PL
            </Initials>
          </div>
          <p className="type-body-s text-ink-inverse-muted">with Daniel Kim &amp; Priya Lal</p>
        </div>
        <ButtonLink href="/blog" variant="lime" icon="arrow-up-right" className="px-[18px]! py-3!">
          Save my seat
        </ButtonLink>
      </div>
    </Reveal>
  );
}
