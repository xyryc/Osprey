"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { wordmarkFonts } from "@/components/ui/customer-logos";
import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";
import { FilterMenu } from "./filter-menu";

const industries = ["All", "Fintech", "SaaS", "Healthtech", "Logistics", "Agencies"] as const;
const sizes = ["All sizes", "1–50", "51–200", "201–1000", "1000+"] as const;

type Industry = (typeof industries)[number];
type Size = (typeof sizes)[number];

type Story = {
  company: string;
  photo: string;
  metric: string;
  metricLabel: string;
  title: string;
  industry: Industry;
  size: Size;
};

const stories: Story[] = [
  {
    company: "HALCYON",
    photo: "collage-photo-2",
    metric: "4.1×",
    metricLabel: "more SQLs from the same headcount",
    title: "How Halcyon rebuilt outbound around hiring signals",
    industry: "SaaS",
    size: "51–200",
  },
  {
    company: "Meridian",
    photo: "person-portrait-6",
    metric: "−58%",
    metricLabel: "time to first meeting",
    title: "Meridian Health’s playbook for regulated markets",
    industry: "Healthtech",
    size: "201–1000",
  },
  {
    company: "lumen",
    photo: "photo",
    metric: "$2.1M",
    metricLabel: "pipeline in 90 days",
    title: "A four-person team that out-prospects a floor of forty",
    industry: "Agencies",
    size: "1–50",
  },
  {
    company: "Oakridge",
    photo: "collage-photo",
    metric: "92%",
    metricLabel: "data accuracy after migration",
    title: "Cleaning 400K CRM records in a weekend",
    industry: "Logistics",
    size: "1000+",
  },
  {
    company: "Parallel",
    photo: "person-portrait-5",
    metric: "11%",
    metricLabel: "reply rate on cold email",
    title: "Why Parallel AI lets Copilot write every first line",
    industry: "SaaS",
    size: "51–200",
  },
  {
    company: "KINETIC",
    photo: "person-portrait-4",
    metric: "6 tools",
    metricLabel: "replaced with one workspace",
    title: "Consolidating the revenue stack at Kinetic",
    industry: "Fintech",
    size: "201–1000",
  },
];

type Filters = { industry: Industry; size: Size };

const matches = (story: Story, { industry, size }: Filters) =>
  (industry === "All" || story.industry === industry) && (size === "All sizes" || story.size === size);

export function CaseStudies() {
  const [filters, setFilters] = useState<Filters>({ industry: "All", size: "All sizes" });
  // Only stories that a filter has hidden fade back in; the rest stay as they are.
  const [returned, setReturned] = useState<ReadonlySet<string>>(new Set());

  const update = (change: Partial<Filters>) => {
    const next = { ...filters, ...change };
    const back = stories.filter((s) => !matches(s, filters) && matches(s, next)).map((s) => s.company);
    setReturned(new Set([...returned, ...back]));
    setFilters(next);
  };

  return (
    <section
      data-section="Case studies"
      className="overflow-clip bg-surface px-5 py-16 tab:px-8 tab:py-20 desk:px-10 desk:py-24"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <div className="flex flex-col desk:flex-row desk:items-end desk:justify-between">
          <Words delay={0} className="type-display-m">
            More stories <em className="tab:text-[48px] tab:tracking-[-0.01em]">from the field</em>
          </Words>
          <Reveal
            delay={0.08}
            className="relative z-10 flex flex-col items-start gap-2 tab:flex-row tab:items-center"
          >
            <div
              role="group"
              aria-label="Filter stories by industry"
              className="relative hidden gap-1 rounded-full bg-subtle p-1 hairline tab:flex"
            >
              {industries.map((industry) => {
                const active = industry === filters.industry;
                return (
                  <button
                    key={industry}
                    type="button"
                    aria-pressed={active}
                    onClick={() => update({ industry })}
                    className={`cursor-pointer rounded-full px-3.5 py-2 type-label-s transition-[background-color,color] duration-[250ms] ease-[ease] ${active ? "bg-ink text-white" : "text-ink-soft"}`}
                  >
                    {industry}
                  </button>
                );
              })}
            </div>
            <div className="relative rounded-full bg-subtle p-1 hairline tab:hidden">
              <FilterMenu
                label="Industry"
                triggerText={filters.industry}
                options={industries}
                value={filters.industry}
                onChange={(industry) => update({ industry })}
                chevron={{ stroke: 2 }}
                triggerClassName="gap-2 bg-ink py-2 text-white"
                menuClassName="top-[44px] -left-3"
              />
            </div>
            <FilterMenu
              label="Team size"
              triggerText={filters.size === "All sizes" ? "Team size" : filters.size}
              options={sizes}
              value={filters.size}
              onChange={(size) => update({ size })}
              triggerClassName="relative gap-1.5 py-2.5 hairline"
              menuClassName="top-[calc(100%+8px)] -left-2 tab:right-0 tab:left-auto"
            />
          </Reveal>
        </div>

        <ul className="grid grid-cols-1 items-start gap-4 tab:grid-cols-2 desk:grid-cols-3">
          {stories.map((story) => (
            <li
              key={story.company}
              hidden={!matches(story, filters)}
              className={returned.has(story.company) ? "animate-[panel-in_0.5s_var(--ease-out-quint)]" : ""}
            >
              <Reveal delay={0.4}>
                <CaseCard {...story} />
              </Reveal>
            </li>
          ))}
          {!stories.some((story) => matches(story, filters)) && (
            <li role="status" className="col-span-full py-12 text-center text-[12px]/[14.4px] opacity-60">
              Nothing matches these filters yet.
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}

function CaseCard({ company, photo, metric, metricLabel, title, industry, size }: Story) {
  return (
    <article className="overflow-clip rounded-[28px] bg-subtle p-2">
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/assets/photos/${photo}.webp`}
          alt=""
          width={374}
          height={260}
          loading="lazy"
          className="h-[233px] w-full rounded-[20px] object-cover tab:h-[228px] tab:rounded-[19px] desk:h-[260px] desk:rounded-[22px]"
        />
        <div className="absolute top-[13px] left-[13px] tab:top-3 tab:left-3 desk:top-3.5 desk:left-3.5">
          <p
            className={`rounded-xl bg-[rgba(255,255,255,0.92)] px-3 py-2 text-[15px]/[18px] whitespace-pre zoom-[0.8947] tab:zoom-[0.8787] desk:zoom-[1] ${wordmarkFonts.manrope}`}
          >
            {company}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-3.5 px-4 pt-5 pb-4">
        <p className="flex items-end gap-2">
          <span className="type-metric-m whitespace-pre">{metric}</span>
          <span className="type-body-s text-ink-soft">{metricLabel}</span>
        </p>
        <h3 className="type-heading-s">{title}</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Tag dot={null} className="relative hairline">
              {industry}
            </Tag>
            <Tag dot={null} className="relative hairline">
              {size}
            </Tag>
          </div>
          <Icon name="arrow-up-right" size={18} />
        </div>
      </div>
    </article>
  );
}
