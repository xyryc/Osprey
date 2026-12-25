import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { wordmarkFonts } from "@/components/ui/customer-logos";
import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";
import { site } from "@/lib/site";

const results = [
  { value: "−70%", label: "research time" },
  { value: "3.4×", label: "pipeline in 90 days" },
  { value: "11%", label: "reply rate" },
];

export function FeaturedStory() {
  return (
    <section
      data-section="Featured story"
      className="px-5 pt-8 pb-10 tab:px-8 tab:pb-12 desk:px-10 desk:pb-16"
    >
      <article className="mx-auto flex max-w-[1200px] flex-col gap-2 overflow-clip rounded-[32px] bg-surface p-3 desk:flex-row desk:items-start">
        <Reveal
          y={0}
          className="relative w-full shrink-0 overflow-clip rounded-[14px] pb-[42px] tab:rounded-3xl tab:pb-0 desk:w-[620px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/photos/visual-photo.webp"
            alt="Smiling man in a patterned jacket reading on his phone by a window"
            width={620}
            height={560}
            className="aspect-[326/294] h-auto w-full rounded-[13px] object-cover tab:aspect-auto tab:h-[560px] tab:w-[620px] tab:rounded-3xl"
          />
          <div className="absolute top-3.5 left-1 tab:top-6 tab:left-6">
            <Link
              href="/customers"
              className="flex items-center gap-2 rounded-full bg-[rgba(255,255,255,0.9)] py-2 pr-3.5 pl-2 zoom-[0.6] transition-[translate] duration-[350ms] ease-out-quint hover:-translate-y-0.5 tab:zoom-[1]"
            >
              <span className="rounded-full bg-ink p-2 text-lime">
                <Icon name="play" size={12} stroke={0} />
              </span>
              <span className="type-label-s whitespace-pre">Watch the 2-min story</span>
            </Link>
          </div>
          <div className="absolute bottom-[39.4px] left-[26px] tab:bottom-[60px] tab:left-10">
            <p className="flex flex-col gap-1 rounded-[20px] bg-lime p-[18px] whitespace-pre shadow-float zoom-[0.6] tab:zoom-[1]">
              <span className="text-[28px]/[32.004px] font-semibold tracking-[-0.02em]">+212%</span>
              <span className="type-caption">meetings booked in Q1</span>
            </p>
          </div>
        </Reveal>

        <Reveal
          y={0}
          delay={0.08}
          className="flex w-full flex-col gap-6 py-9 pr-6 pl-8 tab:pr-8 desk:flex-1 desk:gap-0 desk:pr-10"
        >
          <figure className="flex flex-col gap-6">
            <div className="flex flex-col items-start gap-3 tab:flex-row tab:items-center">
              <p className={`text-[28px]/[33.6px] ${wordmarkFonts.fraunces}`}>Northwind</p>
              <Tag dot={null} className="relative hairline">
                Fintech · 420 people
              </Tag>
            </div>
            <blockquote className="type-quote-l">
              “{site.name} is the first tool my reps open every morning. We booked more meetings in Q1 than in the
              whole of last year.”
            </blockquote>
            <figcaption className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/photos/person-portrait-3.webp"
                alt=""
                width={44}
                height={44}
                loading="lazy"
                className="size-11 rounded-full object-cover"
              />
              <span>
                <span className="block type-label-m">Daniel Kim</span>
                <span className="block type-body-s text-ink-soft">VP of Sales, Northwind Capital</span>
              </span>
            </figcaption>
          </figure>
          <div className="flex flex-col items-start gap-6">
            <dl className="grid w-full grid-cols-2 gap-3 tab:grid-cols-3">
              {results.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse gap-0.5 rounded-2xl bg-subtle p-4">
                  <dt className="type-caption text-ink-soft">{label}</dt>
                  <dd className="type-metric-m">{value}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href="/blog" icon="arrow-up-right" lift>
              Read the full story
            </ButtonLink>
          </div>
        </Reveal>
      </article>
    </section>
  );
}
