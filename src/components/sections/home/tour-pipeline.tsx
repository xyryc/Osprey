import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";
import { site } from "@/lib/site";
import { BentoCard } from "./bento-card";
import { TourPanelHeader } from "./tour-panel-header";

type Deal = { company: string; value: string; initials: string; avatar: string; won?: boolean };

const stages: { name: string; count: number; total: string; deals: Deal[] }[] = [
  {
    name: "Discovery",
    count: 24,
    total: "$1.2M",
    deals: [
      { company: "Halcyon Labs", value: "$48K", initials: "HL", avatar: "bg-violet-soft" },
      { company: "Oakridge Freight", value: "$32K", initials: "OF", avatar: "bg-blue-soft" },
    ],
  },
  {
    name: "Qualified",
    count: 12,
    total: "$860K",
    deals: [
      { company: "Meridian Health", value: "$120K", initials: "MH", avatar: "bg-coral-soft" },
      { company: "Parallel AI", value: "$64K", initials: "PA", avatar: "bg-amber-soft" },
    ],
  },
  {
    name: "Proposal",
    count: 7,
    total: "$540K",
    deals: [{ company: "Lumen Studio", value: "$90K", initials: "LS", avatar: "bg-emerald-soft" }],
  },
  {
    name: "Closed won",
    count: 5,
    total: "$410K",
    deals: [{ company: "Northwind Capital", value: "$140K", initials: "NC", avatar: "bg-surface", won: true }],
  },
];

const suggestions = [
  { company: "Northwind Capital", reason: "Series B + 3 pricing visits" },
  { company: "Halcyon Labs", reason: "Hiring SDRs, champion promoted" },
];

export function TourPipeline() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <TourPanelHeader title="Pipeline" subtitle="$3.1M open across four stages, updated live." />
      <div className="flex flex-1 gap-4">
        <BentoCard
          tone="outline"
          title="Pipeline, visualized"
          description="Drag deals between stages. Forecasts update the second you do."
          className="min-w-0 flex-1"
        >
          <ul className="flex flex-1 gap-2.5">
            {stages.map(({ name, count, total, deals }) => (
              <li key={name} className="flex min-w-0 flex-1 flex-col gap-1.5 rounded-2xl bg-subtle p-2">
                <div className="flex flex-wrap items-center gap-1 px-1 pt-0.5 pb-1 whitespace-nowrap">
                  <p className="flex items-center gap-1.5 type-label-s">
                    {name}
                    <span className="type-caption text-ink-faint">{count}</span>
                  </p>
                  <span className="type-caption text-ink-soft">{total}</span>
                </div>
                {deals.map((deal) => (
                  <DealCard key={deal.company} {...deal} />
                ))}
              </li>
            ))}
          </ul>
        </BentoCard>
        <BentoCard
          tone="inverse"
          title={`${site.name} Copilot`}
          badge={
            <Tag tone="lime" dot={null}>
              AI
            </Tag>
          }
          description="Ask your pipeline anything in plain English."
          className="w-80 shrink-0"
        >
          <CopilotChat />
        </BentoCard>
      </div>
    </div>
  );
}

function DealCard({ company, value, initials, avatar, won }: Deal) {
  return (
    <div className={`flex flex-col gap-2 rounded-xl p-2.5 type-label-s ${won ? "bg-lime" : "bg-surface"}`}>
      <p>{company}</p>
      <div className="flex items-center justify-between">
        <span className="text-ink-soft">{value}</span>
        <span
          aria-hidden
          className={`flex size-[22px] items-center justify-center rounded-full type-caption ${avatar}`}
        >
          {initials}
        </span>
      </div>
    </div>
  );
}

function CopilotChat() {
  return (
    <div className="flex flex-col gap-3">
      <p className="self-end rounded-[14px] bg-inverse-raised px-3.5 py-2.5 type-body-s text-white">
        Who should I call first today?
      </p>
      <div className="flex flex-col gap-2.5 overflow-clip rounded-2xl bg-inverse-raised p-3.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <Icon name="sparkle" size={14} className="text-lime" />
          <p className="type-caption text-ink-inverse-muted">3 accounts crossed your intent threshold overnight</p>
        </div>
        <ol className="flex flex-col gap-2.5">
          {suggestions.map(({ company, reason }, i) => (
            <li key={company} className="flex items-center gap-2.5">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-lime type-caption">
                {i + 1}
              </span>
              <div>
                <p className="type-label-s text-white">{company}</p>
                <p className="type-caption text-ink-inverse-muted">{reason}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="relative hairline flex items-center gap-2.5 rounded-full py-1.5 pr-1.5 pl-4 after:border-line-inverse">
        <span className="flex-1 type-body-s text-ink-inverse-muted">Ask about your pipeline…</span>
        <span aria-hidden className="rounded-full bg-lime p-2">
          <Icon name="arrow-up" size={14} stroke={2.2} />
        </span>
      </div>
    </div>
  );
}
