import type { ReactNode } from "react";
import { CountUp } from "@/components/motion/count-up";
import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";
import { HeroAvatar } from "./hero-avatar";

function Card({ className, children }: { className: string; children: ReactNode }) {
  return <div className={`overflow-clip rounded-[22px] whitespace-pre shadow-float ${className}`}>{children}</div>;
}

const bigNumber = "text-[48px]/[52px] font-medium tracking-[-0.03em]";

export function LeadScoreWidget() {
  return (
    <Card className="flex items-center gap-3.5 bg-surface p-4">
      <div className="relative size-[68px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/art/score-ring-68.svg" alt="" width={68} height={68} className="absolute top-[6.5px] left-[6.5px] max-w-none tab:top-[5.6px] tab:left-[5.6px] desk:top-1 desk:left-1" />
        <span className="absolute top-[40.2px] left-[41.2px] -translate-1/2 text-[20px]/[26px] font-medium tracking-[-0.01em] tab:top-[38.4px] tab:left-[39.9px] desk:top-[36.7px] desk:left-[36.7px]">
          92
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="type-caption text-ink-soft">Lead score</span>
        <span className="type-label-m">Ava Thompson</span>
        <Tag tone="lime" dot="#4E6410">
          High intent
        </Tag>
      </div>
    </Card>
  );
}

export function MeetingsWidget() {
  return (
    <Card className="flex w-[220px] flex-col gap-2.5 bg-amber p-[18px]">
      <div className="flex items-center justify-between type-label-s">
        Meetings booked
        <span className="rounded-full bg-surface p-1.5">
          <Icon name="calendar" size={14} />
        </span>
      </div>
      <div className="flex items-end gap-2.5">
        <span className={bigNumber}>
          <CountUp value="38" />
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-grow="y" suppressHydrationWarning src="/assets/art/mini-bars-70.svg" alt="" width={70} height={40} />
      </div>
      <span className="type-caption">↑ 24% vs. last week</span>
    </Card>
  );
}

export function RatingWidget() {
  return (
    <div className="flex items-center gap-[3px] rounded-full bg-violet-soft px-3.5 py-2 whitespace-pre text-violet shadow-float">
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon key={n} name="star" size={14} />
      ))}
      <span className="type-label-s text-ink">4.9 · 1,200+ reviews</span>
    </div>
  );
}

const matched = [
  { initials: "JD", tint: "bg-blue-soft" },
  { initials: "KL", tint: "bg-coral-soft" },
  { initials: "RS", tint: "bg-violet-soft" },
  { initials: "+9", tint: "bg-surface" },
];

export function NewLeadsWidget() {
  return (
    <Card className="flex w-[250px] flex-col gap-1 bg-lime p-[18px]">
      <span className={bigNumber}>
        <CountUp value="1,284" />
      </span>
      <span className="w-[200px] type-body-s whitespace-normal">new leads matched your ICP this week</span>
      <div className="flex items-center justify-between pt-2.5">
        <div className="flex">
          {matched.map(({ initials, tint }) => (
            <HeroAvatar key={initials} ring="after:border-lime" className={`size-[26px] tab:size-[26.4px] desk:size-[26px] type-caption ${tint}`}>
              {initials}
            </HeroAvatar>
          ))}
        </div>
        <span className="rounded-full bg-surface px-2.5 py-[5px] type-label-s">+312 today</span>
      </div>
    </Card>
  );
}

export function SignalWidget() {
  return (
    <Card className="flex w-[290px] flex-col gap-2.5 bg-surface p-4">
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-coral-soft p-1.5 text-coral">
          <Icon name="zap" size={14} />
        </span>
        <span className="flex-1 type-label-s">Buying signal</span>
        <span className="type-caption text-ink-faint">2m ago</span>
      </div>
      <p className="type-body-s whitespace-normal">Northwind Capital raised a $40M Series B and is hiring 6 SDRs.</p>
      <div className="flex gap-1.5 type-label-s">
        <span className="rounded-full bg-ink px-4 py-[9px] text-white">Add to sequence</span>
        <span className="rounded-full px-4 py-[9px]">View</span>
      </div>
    </Card>
  );
}

export function VerifiedChip() {
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-emerald-soft py-1.5 pr-3 pl-2 type-label-s whitespace-pre shadow-float">
      <Icon name="shield" size={14} className="text-emerald" />
      Email verified
    </div>
  );
}
