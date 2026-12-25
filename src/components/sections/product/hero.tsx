import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";
import { site } from "@/lib/site";

const stats = [
  { value: "270M", label: "contacts" },
  { value: "60M", label: "companies" },
  { value: "30+", label: "data sources" },
];

const scores = [
  { label: "ICP fit", value: 96 },
  { label: "Intent", value: 88 },
  { label: "Engagement", value: 72 },
];

export function Hero() {
  return (
    <section data-section="Hero" className="px-5 pt-10 pb-3.5 tab:px-8 tab:pt-12 tab:pb-20 desk:px-10 desk:pt-14 desk:pb-24">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 tab:gap-10 desk:flex-row desk:items-center desk:gap-14">
        <div className="flex min-w-0 flex-col items-start gap-6 desk:flex-1">
          <Reveal on="load" delay={0.15} className="flex">
            <Tag tone="lime" dot="#4E6410">{`The ${site.name} platform`}</Tag>
          </Reveal>
          <Words as="h1" on="load" delay={0.23} className="type-display-xl">
            The sales intelligence platform, <em>end to end.</em>
          </Words>
          <Reveal as="p" on="load" delay={0.31} className="max-w-[500px] type-body-l text-ink-soft">
            Find, score, enrich and engage the right accounts from one workspace. Six modules that share one source
            of truth — so your data, scoring and outreach never drift apart.
          </Reveal>
          <div className="flex flex-wrap gap-3 pt-2">
            <Reveal on="load" delay={0.39}>
              <ButtonLink href="/pricing" icon="arrow-up-right">
                Start free trial
              </ButtonLink>
            </Reveal>
            <Reveal on="load" delay={0.47} y={12}>
              <ButtonLink
                href="/contact"
                variant="white"
                className="relative hairline after:border-line-strong"
              >
                Watch 3-min tour
              </ButtonLink>
            </Reveal>
          </div>
          <dl className="flex pt-6">
            {stats.map(({ value, label }) => (
              <Reveal
                key={label}
                on="load"
                delay={0.55}
                className="relative flex flex-col-reverse items-start gap-0.5 px-6 max-[364px]:px-3.5 not-first:after:absolute not-first:after:inset-0 not-first:after:border-l not-first:after:border-line-strong first:pl-0"
              >
                <dt className="type-body-s text-ink-soft">{label}</dt>
                <dd className="type-metric-m">{value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

/** Photo with floating product cards; phones show it at 60%. */
function HeroVisual() {
  return (
    <Reveal
      on="load"
      delay={0.55}
      className="flex w-full max-w-[360px] justify-end tab:max-w-none tab:justify-start tab:pl-[60px] desk:w-[600px] desk:shrink-0"
    >
      <div className="relative h-[640px] w-[540px] shrink-0 zoom-[0.6] max-[364px]:zoom-[0.5] tab:zoom-[1]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/photos/hero-visual-photo.webp"
          alt="Sales rep in glasses checking her phone at her desk"
          width={540}
          height={640}
          fetchPriority="high"
          className="size-full rounded-[32px] object-cover"
        />
        <AccountCard />
        <p className="absolute top-12 left-[278px] flex items-center gap-2 rounded-full bg-surface py-2 pr-3.5 pl-2 type-label-s whitespace-pre shadow-float tab:left-[270px]">
          <span className="rounded-full bg-coral-soft p-1.5 text-coral">
            <Icon name="zap" size={14} />
          </span>
          New signal · Hiring 6 SDRs
        </p>
        <p className="absolute top-[537px] left-[308px] rounded-2xl bg-violet px-4 py-3 type-label-s whitespace-pre text-white shadow-float tab:top-[560px] tab:left-[300px]">
          Meeting booked · Thu 10:30
        </p>
      </div>
    </Reveal>
  );
}

function AccountCard() {
  return (
    <div className="absolute top-[400px] left-0 flex w-[270px] flex-col gap-3 rounded-[20px] bg-surface p-4 shadow-float tab:-left-12 desk:-left-[60px]">
      <div className="flex items-center gap-2.5">
        <span aria-hidden className="rounded-lg bg-lime px-2 py-1 type-label-s">
          N
        </span>
        <div className="flex-1">
          <p className="type-label-s">Northwind Capital</p>
          <p className="type-caption text-ink-soft">Fintech · 420 people</p>
        </div>
        <span className="rounded-full bg-lime-soft py-1 pr-2.5 pl-2 type-label-s">94</span>
      </div>
      <dl className="flex flex-col gap-3">
        {scores.map(({ label, value }, i) => (
          <div key={label} className="flex flex-wrap justify-between gap-y-1 type-caption">
            <dt className="text-ink-soft">{label}</dt>
            <dd>{value}</dd>
            <div aria-hidden className="h-[5px] w-full overflow-clip rounded-[3px] bg-muted">
              <div
                suppressHydrationWarning
                data-grow="x"
                className="h-full rounded-[3px] bg-ink"
                style={{ width: `${value}%`, "--grow-delay": `${i * 110}ms` } as CSSProperties}
              />
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}
