import { BentoCard } from "./bento-card";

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
    deals: [
      { company: "Northwind Capital", value: "$140K", initials: "NC", avatar: "bg-surface", won: true },
    ],
  },
];

export function PipelineCard({ className }: { className?: string }) {
  return (
    <BentoCard
      tone="outline"
      title="Pipeline, visualized"
      description="Drag deals between stages. Forecasts update the second you do."
      className={className}
    >
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(max(140px,34%),1fr))] items-start gap-2.5 tab:grid-cols-4 tab:items-stretch desk:flex-1">
        {stages.map(({ name, count, total, deals }) => (
          <li key={name} className="flex min-w-0 flex-col gap-2 overflow-clip rounded-2xl bg-subtle p-2.5">
            <div className="flex items-center justify-between px-1 pt-0.5 pb-1 whitespace-nowrap">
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
  );
}

function DealCard({ company, value, initials, avatar, won }: Deal) {
  return (
    <div className={`flex flex-col gap-2.5 rounded-xl p-3 ${won ? "bg-lime" : "bg-surface"}`}>
      <p className="type-label-s">{company}</p>
      <div className="flex items-center justify-between">
        <span className="type-label-s text-ink-soft">{value}</span>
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
