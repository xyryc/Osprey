import { Icon } from "@/components/ui/icon";
import { BentoCard } from "./bento-card";
import { TourPanelHeader } from "./tour-panel-header";

const filters = ["Industry: Fintech", "Headcount: 50–500", "Region: EMEA"];

const companies = [
  { name: "Northwind Capital", industry: "Fintech", size: "420", intent: 86, score: 94, tile: "bg-lime", bar: "bg-emerald" },
  { name: "Halcyon Labs", industry: "Dev tools", size: "180", intent: 74, score: 89, tile: "bg-violet-soft", bar: "bg-emerald" },
  { name: "Meridian Health", industry: "Healthtech", size: "1.2k", intent: 52, score: 76, tile: "bg-coral-soft", bar: "bg-amber" },
  { name: "Oakridge Freight", industry: "Logistics", size: "860", intent: 30, score: 61, tile: "bg-blue-soft", bar: "bg-coral" },
];

const factors = [
  { label: "ICP fit", value: 96 },
  { label: "Buying intent", value: 88 },
  { label: "Engagement", value: 74 },
  { label: "Timing", value: 81 },
];

const row = "grid grid-cols-[minmax(136px,1fr)_minmax(66px,88px)_minmax(32px,44px)_minmax(44px,80px)_52px] items-center gap-3 px-3.5 py-2.5 text-left";
const rowLine = "relative hairline after:border-0 after:border-b";

export function TourLeads() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <TourPanelHeader title="Lead Explorer" subtitle="128 new accounts match your ICP this week." />
      <div className="flex flex-1 gap-4">
        <BentoCard
          title="Lead Explorer"
          description="Search 270M contacts and 60M companies with filters that actually understand your ICP."
          className="min-w-0 flex-1"
        >
          <div className="flex flex-col gap-2.5">
            <div className="relative hairline flex items-center gap-2.5 rounded-xl bg-surface px-3 py-2.5">
              <Icon name="search" size={16} className="text-ink-faint" />
              <p className="flex-1 type-body-s">Series B fintech, 50–500 people, hiring SDRs</p>
              <kbd className="rounded-md bg-muted px-1.5 py-0.5 type-caption text-ink-soft">⌘K</kbd>
            </div>
            <ul className="flex flex-wrap gap-1.5 type-label-s whitespace-nowrap">
              {filters.map((filter) => (
                <li
                  key={filter}
                  className="relative hairline flex items-center gap-1.5 rounded-full bg-surface py-[5px] pr-2 pl-2.5"
                >
                  {filter}
                  <Icon name="x" size={12} className="text-ink-faint" />
                </li>
              ))}
              <li className="flex items-center gap-1 px-2.5 py-[5px] text-ink-soft">
                <Icon name="plus" size={12} />
                Add filter
              </li>
            </ul>
            <CompanyTable />
          </div>
        </BentoCard>
        <BentoCard
          tone="outline"
          title="AI lead scoring"
          description="Every account gets a 0–100 score from fit, intent and engagement — with the reasons spelled out."
          className="w-[340px] shrink-0"
        >
          <Score />
        </BentoCard>
      </div>
    </div>
  );
}

function CompanyTable() {
  return (
    <table className="relative hairline block overflow-clip rounded-[14px] bg-surface">
      <thead className="block">
        <tr className={`${row} ${rowLine}`}>
          {["Company", "Industry", "Size", "Intent", "Score"].map((heading) => (
            <th key={heading} scope="col" className="type-mono-s text-ink-faint uppercase">
              {heading}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block">
        {companies.map(({ name, industry, size, intent, score, tile, bar }, i) => (
          <tr key={name} className={`${row} ${i < companies.length - 1 ? rowLine : ""}`}>
            <td className="flex items-center gap-2.5 type-label-s">
              <span aria-hidden className={`flex size-6 shrink-0 items-center justify-center rounded-[7px] ${tile}`}>
                {name[0]}
              </span>
              <span className="truncate">{name}</span>
            </td>
            <td className="type-body-s text-ink-soft">{industry}</td>
            <td className="type-body-s text-ink-soft">{size}</td>
            <td>
              <div role="img" aria-label={`Intent ${intent}%`} className="h-1.5 rounded-[3px] bg-muted">
                <div className={`h-full rounded-[3px] ${bar}`} style={{ width: `${intent}%` }} />
              </div>
            </td>
            <td className={`rounded-lg py-[3px] text-center type-label-s ${i === 0 ? "bg-lime" : "bg-subtle"}`}>
              {score}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Score() {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="relative h-[140px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/art/gauge-240.svg"
          alt=""
          width={240}
          height={128}
          loading="lazy"
          className="absolute top-1.5 left-[52px]"
        />
        <p className="absolute top-[66px] left-[143px] type-metric-l">92</p>
        <p className="absolute top-[118px] left-[135px] type-caption text-ink-soft">Hot · call today</p>
      </div>
      <dl className="flex flex-col gap-2.5">
        {factors.map(({ label, value }) => (
          <div key={label} className="flex flex-col gap-1.5">
            <div className="flex justify-between type-label-s">
              <dt className="text-ink-soft">{label}</dt>
              <dd>{value}</dd>
            </div>
            <div aria-hidden className="h-1.5 rounded-[3px] bg-muted">
              <div className="h-full rounded-[3px] bg-ink" style={{ width: `${value}%` }} />
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}
