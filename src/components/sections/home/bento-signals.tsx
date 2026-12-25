import { Icon, type IconName } from "@/components/ui/icon";
import { BentoCard } from "./bento-card";

const signals: { type: string; text: string; ago: string; icon: IconName; tile: string }[] = [
  {
    type: "Funding",
    text: "Northwind raised $40M Series B",
    ago: "2m",
    icon: "dollar",
    tile: "bg-coral-soft text-coral",
  },
  {
    type: "Hiring",
    text: "Halcyon is hiring 6 SDRs",
    ago: "18m",
    icon: "users",
    tile: "bg-blue-soft text-blue",
  },
  {
    type: "Tech change",
    text: "Meridian is evaluating a new CRM",
    ago: "1h",
    icon: "layers",
    tile: "bg-violet-soft text-violet",
  },
  {
    type: "Web visit",
    text: "Oakridge viewed pricing 4×",
    ago: "3h",
    icon: "globe",
    tile: "bg-emerald-soft text-emerald",
  },
];

export function SignalsCard({ className }: { className?: string }) {
  return (
    <BentoCard
      title="Intent signals"
      description="Funding, hiring, tech changes and web visits — streamed in the moment they happen."
      className={className}
    >
      <ul className="flex flex-col gap-2">
        {signals.map(({ type, text, ago, icon, tile }) => (
          <li
            key={type}
            className="flex flex-col gap-3 rounded-[14px] bg-surface px-3 py-2.5 desk:flex-row desk:items-center"
          >
            <span className={`w-max rounded-[10px] p-[7px] ${tile}`}>
              <Icon name={icon} size={16} />
            </span>
            <div className="min-w-0 desk:flex-1">
              <p className="type-caption text-ink-soft">{type}</p>
              <p className="type-label-s">{text}</p>
            </div>
            <span className="type-caption text-ink-faint">{ago}</span>
          </li>
        ))}
      </ul>
    </BentoCard>
  );
}
