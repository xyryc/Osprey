import { Icon } from "@/components/ui/icon";
import { BentoCard } from "./bento-card";

const filters = ["Industry: Fintech", "Headcount: 50–500", "Region: EMEA"];

const companies = [
  {
    name: "Northwind Capital",
    industry: "Fintech",
    size: "420",
    intent: 86,
    score: 94,
    tile: "bg-lime",
    bar: "bg-emerald",
  },
  {
    name: "Halcyon Labs",
    industry: "Dev tools",
    size: "180",
    intent: 74,
    score: 89,
    tile: "bg-violet-soft",
    bar: "bg-emerald",
  },
  {
    name: "Meridian Health",
    industry: "Healthtech",
    size: "1.2k",
    intent: 52,
    score: 76,
    tile: "bg-coral-soft",
    bar: "bg-amber",
  },
  {
    name: "Oakridge Freight",
    industry: "Logistics",
    size: "860",
    intent: 30,
    score: 61,
    tile: "bg-blue-soft",
    bar: "bg-coral",
  },
];

export function LeadExplorerCard({ className }: { className?: string }) {
  return (
    <BentoCard
      title="Lead Explorer"
      description="Search 270M contacts and 60M companies with filters that actually understand your ICP."
      className={className}
    >
      <div className="flex flex-col gap-2.5">
        <div className="relative hairline flex flex-col items-start gap-2.5 rounded-xl bg-surface px-3 py-2.5 desk:flex-row desk:items-center">
          <Icon name="search" size={16} className="text-ink-faint" />
          <p className="type-body-s desk:flex-1">Series B fintech, 50–500 people, hiring SDRs</p>
          <kbd className="rounded-md bg-muted px-1.5 py-0.5 type-caption text-ink-soft">⌘K</kbd>
        </div>

        <ul className="grid grid-cols-[repeat(auto-fit,minmax(141px,1fr))] gap-3 tab:flex tab:gap-1.5">
          {filters.map((filter) => (
            <li
              key={filter}
              className="relative hairline flex items-center gap-1.5 overflow-clip rounded-full bg-surface py-[5px] pr-2 pl-2.5 type-label-s whitespace-nowrap"
            >
              {filter}
              <Icon name="x" size={12} className="text-ink-faint" />
            </li>
          ))}
          <li className="flex items-center gap-1 px-2.5 py-[5px] type-label-s whitespace-nowrap text-ink-soft">
            <Icon name="plus" size={12} />
            Add filter
          </li>
        </ul>

        <CompanyTable />
      </div>
    </BentoCard>
  );
}

/** Column template shared by every row. Industry and size only appear from tablet up. */
const row =
  "grid grid-cols-[minmax(0,1fr)_56px_52px] items-center gap-2 p-2.5 tab:grid-cols-[minmax(0,1fr)_110px_60px_120px_52px] tab:gap-3 tab:px-3.5";
const rowLine = "relative hairline after:border-0 after:border-b";
const wideOnly = "hidden tab:block";

function CompanyTable() {
  return (
    <div
      role="table"
      aria-label="Matching companies"
      className="relative hairline overflow-clip rounded-[14px] bg-surface tab:zoom-[0.89] desk:zoom-[1]"
    >
      <div role="row" className={`type-mono-s text-ink-faint uppercase ${row} ${rowLine}`}>
        <span role="columnheader">Company</span>
        <span role="columnheader" className={wideOnly}>
          Industry
        </span>
        <span role="columnheader" className={wideOnly}>
          Size
        </span>
        <span role="columnheader">Intent</span>
        <span role="columnheader">Score</span>
      </div>
      {companies.map(({ name, industry, size, intent, score, tile, bar }, i) => (
        <div role="row" key={name} className={`${row} ${i < companies.length - 1 ? rowLine : ""}`}>
          <div role="cell" className="flex items-center gap-2.5 type-label-s whitespace-nowrap">
            <span
              aria-hidden
              className={`flex size-6 shrink-0 items-center justify-center rounded-[7px] tab:size-[23.6px] desk:size-6 ${tile}`}
            >
              {name[0]}
            </span>
            <span className="truncate">{name}</span>
          </div>
          <span role="cell" className={`type-body-s text-ink-soft ${wideOnly}`}>
            {industry}
          </span>
          <span role="cell" className={`type-body-s text-ink-soft ${wideOnly}`}>
            {size}
          </span>
          <div role="cell" aria-label={`${intent}%`} className="h-1.5 overflow-clip rounded-[3px] bg-muted">
            <div data-grow="x" className={`h-full rounded-[3px] ${bar}`} style={{ width: `${intent}%` }} />
          </div>
          <span
            role="cell"
            className={`rounded-lg py-[3px] text-center type-label-s ${i === 0 ? "bg-lime" : "bg-subtle"}`}
          >
            {score}
          </span>
        </div>
      ))}
    </div>
  );
}
