import { Icon, type IconName } from "@/components/ui/icon";
import { Dot } from "@/components/ui/tag";
import { BentoCard } from "./bento-card";
import { TourPanelHeader } from "./tour-panel-header";

/** `replies` is the bar height in percent, `target` the marker's offset in px from the top of the bar. */
const weeks = [
  { replies: 46, target: -8 },
  { replies: 65, target: 18 },
  { replies: 89, target: 30 },
  { replies: 75, target: 16 },
  { replies: 60, target: -6 },
  { replies: 81, target: 20 },
];

const signals: { type: string; text: string; ago: string; icon: IconName; tile: string }[] = [
  { type: "Funding", text: "Northwind raised $40M Series B", ago: "2m", icon: "dollar", tile: "bg-coral-soft text-coral" },
  { type: "Hiring", text: "Halcyon is hiring 6 SDRs", ago: "18m", icon: "users", tile: "bg-blue-soft text-blue" },
  { type: "Tech change", text: "Meridian is evaluating a new CRM", ago: "1h", icon: "layers", tile: "bg-violet-soft text-violet" },
  { type: "Web visit", text: "Oakridge viewed pricing 4×", ago: "3h", icon: "globe", tile: "bg-emerald-soft text-emerald" },
];

export function TourReports() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <TourPanelHeader title="Reports" subtitle="October performance across every sequence." />
      <div className="flex flex-1 gap-4">
        <BentoCard
          title="Campaign analytics"
          description="See which sequences book meetings — not just opens."
          className="min-w-0 flex-1"
        >
          <RepliesChart />
        </BentoCard>
        <BentoCard
          title="Intent signals"
          description="Funding, hiring, tech changes and web visits — streamed in the moment they happen."
          className="min-w-0 flex-1"
        >
          <ul className="flex flex-col gap-2">
            {signals.map(({ type, text, ago, icon, tile }) => (
              <li key={type} className="flex items-center gap-3 rounded-[14px] bg-surface px-3 py-2.5">
                <span className={`rounded-[10px] p-[7px] ${tile}`}>
                  <Icon name={icon} size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="type-caption text-ink-soft">{type}</p>
                  <p className="truncate type-label-s">{text}</p>
                </div>
                <span className="type-caption text-ink-faint">{ago}</span>
              </li>
            ))}
          </ul>
        </BentoCard>
      </div>
    </div>
  );
}

function RepliesChart() {
  return (
    <div className="flex flex-col gap-2.5">
      <ul className="flex gap-4 type-label-s">
        <li className="flex items-center gap-1.5">
          <Dot size={8} color="var(--color-lime)" />
          Replies 1,248
        </li>
        <li className="flex items-center gap-1.5">
          <Dot size={8} color="var(--color-ink)" />
          Target
        </li>
      </ul>
      <div
        role="img"
        aria-label="Replies per week against target. Weeks 2, 3, 4 and 6 beat the target."
        className="flex h-44 items-end gap-[11px] px-1 pb-1"
      >
        {weeks.map(({ replies, target }, i) => (
          <div key={i} className="relative flex-1 overflow-clip rounded-t-lg bg-lime" style={{ height: `${replies}%` }}>
            <span className="absolute inset-x-1 h-0.5 rounded-xs bg-ink" style={{ top: target }} />
          </div>
        ))}
      </div>
      <div aria-hidden className="flex justify-between px-3 type-caption text-ink-faint">
        {weeks.map((_, i) => (
          <span key={i}>W{i + 1}</span>
        ))}
      </div>
    </div>
  );
}
