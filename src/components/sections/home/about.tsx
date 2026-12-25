import Link from "next/link";
import type { ReactNode } from "react";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { nudge } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";
import { site } from "@/lib/site";

const reviewers = [
  { initials: "EM", tint: "bg-amber-soft" },
  { initials: "TK", tint: "bg-blue-soft" },
  { initials: "NB", tint: "bg-coral-soft" },
  { initials: "JW", tint: "bg-emerald-soft" },
  { initials: "AL", tint: "bg-violet-soft" },
];

const pipelineBars = [
  { label: `Before ${site.name}`, value: "$1.4M", bar: "w-24 bg-muted" },
  { label: `With ${site.name}`, value: "$4.5M", bar: "w-full max-w-80 bg-lime" },
];

export function About() {
  return (
    <section
      data-section="About"
      className="px-5 pt-10 pb-16 tab:px-8 tab:pb-20 desk:px-10 desk:pb-[120px]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 tab:gap-10 desk:gap-[72px]">
        <div className="flex flex-col gap-8 tab:gap-10 desk:flex-row">
          <Reveal className="flex shrink-0 flex-col items-start gap-4 desk:w-[360px]">
            <Tag className="relative hairline">About {site.name}</Tag>
            <p className="max-w-[300px] type-body-m text-ink-soft">
              Built by former SDR leaders who were tired of researching instead of selling.
            </p>
          </Reveal>
          <Words as="h2" className="type-display-m desk:flex-1">
            <span className="text-ink-faint">Great reps used to spend half their week on research.</span>
            {` With ${site.name}, the research does itself — every morning your team gets a ranked list of accounts that are ready to buy, and the context to start the conversation.`}
          </Words>
        </div>

        <div className="flex flex-col gap-4 desk:h-[540px] desk:flex-row">
          <ProofCard />
          <Reveal delay={0.24} className="flex flex-1 flex-col gap-4">
            <PipelineCard />
            <div className="flex flex-col gap-4 desk:h-[250px] desk:flex-row">
              <MetricCard
                label="Faster outreach"
                tone="bg-coral-soft!"
                dot="#FF7A45"
                icon="clock"
                value="47%"
              >
                Shorter time from first signal to first meeting.
              </MetricCard>
              <MetricCard label="Less busywork" tone="bg-violet-soft!" dot="#8B7BF6" icon="target" value="11h">
                Saved per rep, every week, on research and data entry.
              </MetricCard>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ProofCard() {
  return (
    <Reveal
      delay={0.16}
      className="flex shrink-0 flex-col justify-between gap-6 rounded-[28px] bg-inverse p-8 text-white desk:w-96"
    >
      <div className="flex flex-col items-start gap-5">
        <span className="flex items-center gap-2 rounded-full bg-inverse-raised py-1.5 pr-3 pl-2 type-label-s">
          <Icon name="trend" size={14} className="text-lime" />
          Performance
        </span>
        <h3 className="tab:max-w-[300px] type-heading-l">Proven by revenue teams who hate guesswork.</h3>
        <p className="type-body-m text-ink-inverse-muted tab:max-w-[300px]">
          Teams on {site.name} replace three to five point tools and see results inside the first quarter.
        </p>
        <Link
          href="/customers"
          className="group/btn flex items-center gap-1.5 type-label-m whitespace-pre text-lime link-fade"
        >
          Read customer stories
          <Icon name="arrow-up-right" size={14} className={nudge("arrow-up-right")} />
        </Link>
      </div>
      <div className="flex flex-col gap-3">
        <div data-grow="x" className="h-px bg-line-inverse" />
        <div className="flex items-center gap-3">
          <div aria-hidden className="flex">
            {reviewers.map(({ initials, tint }) => (
              <span
                key={initials}
                className={`flex size-[30px] items-center justify-center rounded-full type-label-s text-ink ${tint}`}
              >
                {initials}
              </span>
            ))}
          </div>
          <div className="flex flex-col gap-0.5">
            <div aria-hidden className="flex gap-0.5 text-lime">
              {[1, 2, 3, 4, 5].map((n) => (
                <Icon key={n} name="star" size={12} />
              ))}
            </div>
            <span className="type-caption text-ink-inverse-muted min-[380px]:whitespace-pre">4.9/5 from 1,200+ reviews</span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function PipelineCard() {
  return (
    <div className="flex flex-col gap-8 rounded-[28px] bg-surface p-8 tab:gap-10 desk:h-[274px] desk:flex-row desk:items-end">
      <div className="flex flex-col items-start justify-between gap-6 desk:flex-1 desk:self-stretch">
        <Tag tone="lime" dot="#4E6410">
          More qualified pipeline
        </Tag>
        <div className="flex flex-col gap-2 tab:max-w-[340px]">
          <div className="type-metric-xl">
            <CountUp value="3.2×" />
          </div>
          <p className="type-body-m text-ink-soft">
            Average lift in sales-qualified pipeline within 90 days of switching to {site.name}.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-[18px] pb-2 desk:w-80">
        {pipelineBars.map(({ label, value, bar }) => (
          <div key={label} className="flex flex-col gap-2">
            <div className="flex justify-between type-label-s">
              <span className="text-ink-soft">{label}</span>
              {value}
            </div>
            <div data-grow="x" className={`h-10 rounded-[10px] ${bar}`} />
          </div>
        ))}
        <span className="type-caption text-ink-faint">Quarterly SQL pipeline, median customer</span>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  tone,
  dot,
  icon,
  value,
  children,
}: {
  label: string;
  tone: string;
  dot: string;
  icon: IconName;
  value: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between gap-6 rounded-[28px] bg-surface p-8 desk:flex-1">
      <div className="flex items-center justify-between">
        <Tag className={tone} dot={dot}>
          {label}
        </Tag>
        <Icon name={icon} size={18} className="text-ink-faint" />
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="type-metric-l">
          <CountUp value={value} />
        </div>
        <p className="max-w-[280px] type-body-s text-ink-soft">{children}</p>
      </div>
    </div>
  );
}
