import { Icon, type IconName } from "@/components/ui/icon";
import { HeroAvatar } from "./hero-avatar";

const leads = [
  { initials: "AT", name: "Ava Thompson", role: "VP Sales · Northwind", score: 92, avatar: "bg-coral-soft", badge: "bg-lime" },
  { initials: "LP", name: "Leo Park", role: "Head of RevOps · Halcyon", score: 87, avatar: "bg-blue-soft", badge: "bg-lime-soft" },
  { initials: "SO", name: "Sara Okafor", role: "CRO · Meridian", score: 81, avatar: "bg-emerald-soft", badge: "bg-amber-soft" },
];
const segments = ["Hot leads", "Signals", "Tasks"];
const tabs: IconName[] = ["home", "search", "bar-chart", "user"];

export function HeroPhone() {
  return (
    <div className="relative h-[620px] w-[300px] overflow-clip rounded-[52px] bg-inverse whitespace-pre shadow-float">
      <div className="absolute top-2.5 left-2.5 flex h-[600px] w-[280px] flex-col gap-3 overflow-clip rounded-[42px] bg-canvas px-3.5 pt-[54px]">
        <span className="absolute top-[17px] left-7 type-label-s">9:41</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/art/screen-status-icons-46.svg"
          alt=""
          width={46}
          height={12}
          className="absolute top-[19px] right-[22px]"
        />

        <div className="flex items-center gap-2.5">
          <HeroAvatar className="size-8 bg-amber-soft type-label-s">MR</HeroAvatar>
          <div className="flex-1">
            <div className="type-caption text-ink-soft">Good morning</div>
            <div className="type-label-m">Maya Rivera</div>
          </div>
          <span className="rounded-full bg-surface p-2">
            <Icon name="bell" size={16} />
          </span>
        </div>

        <div className="flex flex-col gap-1.5 rounded-[20px] bg-surface p-3.5">
          <div className="flex items-center justify-between">
            <span className="type-caption text-ink-soft">Pipeline this week</span>
            <span className="rounded-full bg-emerald-soft py-1 pr-2.5 pl-2 type-label-s">+18.4%</span>
          </div>
          <div className="text-[28px]/[32px] font-semibold tracking-[-0.02em]">$482,900</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-grow="line"
            suppressHydrationWarning
            src="/assets/art/pipeline-card-sparkline-226.svg"
            alt=""
            className="h-[58px] w-full"
          />
        </div>

        <div className="flex gap-1 rounded-full bg-muted p-[3px]">
          {segments.map((label, i) => (
            <span
              key={label}
              className={`flex-1 rounded-full py-1.5 text-center type-label-s ${i === 0 ? "bg-surface" : "text-ink-soft"}`}
            >
              {label}
            </span>
          ))}
        </div>

        <div className="rounded-[20px] bg-surface px-3 py-1">
          {leads.map((lead) => (
            <div
              key={lead.name}
              className="relative flex items-center gap-2.5 py-2.5 hairline after:border-0 not-last:after:border-b"
            >
              <HeroAvatar className={`size-8 type-label-s ${lead.avatar}`}>{lead.initials}</HeroAvatar>
              <div className="flex-1">
                <div className="type-label-s">{lead.name}</div>
                <div className="type-caption text-ink-soft">{lead.role}</div>
              </div>
              <span className={`rounded-lg px-2 py-1 type-label-s ${lead.badge}`}>{lead.score}</span>
            </div>
          ))}
        </div>

        <div className="absolute top-[530px] left-12 flex gap-1 rounded-full bg-surface p-1.5">
          {tabs.map((icon, i) => (
            <span key={icon} className={`rounded-full p-[11px] ${i === 0 ? "bg-ink text-white" : "text-ink-soft"}`}>
              <Icon name={icon} size={18} />
            </span>
          ))}
        </div>
      </div>
      <div className="absolute top-[22px] left-[104px] h-[26px] w-[92px] rounded-[13px] bg-inverse" />
    </div>
  );
}
