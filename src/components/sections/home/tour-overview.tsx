import type { CSSProperties } from "react";
import { Dot, Tag } from "@/components/ui/tag";
import { TourPanelHeader } from "./tour-panel-header";

const kpis = [
  { label: "Total leads", value: "12,480", change: "+12.4%", sparkline: "/assets/art/sparkline-84.svg" },
  { label: "Qualified", value: "3,214", change: "+8.1%", sparkline: "/assets/art/sparkline-84-2.svg" },
  { label: "Meetings booked", value: "284", change: "+24.0%", sparkline: "/assets/art/sparkline-84-3.svg" },
  { label: "Pipeline value", value: "$4.82M", change: "+18.2%", sparkline: "/assets/art/sparkline-84-4.svg" },
];

const funnel = [
  { label: "Leads", value: "12,480", width: 264, color: "bg-muted" },
  { label: "MQL", value: "5,920", width: 164, color: "bg-violet-soft" },
  { label: "SQL", value: "3,214", width: 111, color: "bg-violet" },
  { label: "Meetings", value: "284", width: 63, color: "bg-lime" },
  { label: "Won", value: "97", width: 32, color: "bg-ink" },
];

export function TourOverview() {
  return (
    // The gaps between rows keep their size while the rest of the window is zoomed out.
    <div className="flex min-h-0 flex-1 flex-col gap-[calc(16px/var(--zoom))]">
      <TourPanelHeader
        title="Good morning, Maya"
        subtitle="Here’s what changed in your pipeline since yesterday."
        titleClassName="text-[20px]/[26px] font-medium tracking-[-0.01em]"
      />
      <dl className="flex gap-3">
        {kpis.map(({ label, value, change, sparkline }) => (
          <div key={label} className="flex min-w-0 flex-1 flex-col gap-2.5 rounded-2xl bg-surface p-4">
            <dt className="type-label-s text-ink-soft">{label}</dt>
            <dd className="flex items-end justify-between">
              <div className="flex flex-col items-start gap-1.5">
                <span className="text-[28px]/[32px] font-semibold tracking-[-0.02em]">{value}</span>
                <span className="rounded-full bg-emerald-soft py-1 pr-2.5 pl-2 type-label-s">{change}</span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-grow="line"
                src={sparkline}
                alt=""
                width={84}
                height={30}
                loading="lazy"
                className="h-[30px] w-[84px] min-w-0"
              />
            </dd>
          </div>
        ))}
      </dl>
      <div className="flex min-h-0 flex-1 gap-3">
        <LeadAcquisition />
        <ConversionFunnel />
      </div>
    </div>
  );
}

function LeadAcquisition() {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3.5 overflow-clip rounded-2xl bg-surface p-[18px]">
      <div className="flex items-center justify-between">
        <h4 className="type-heading-s">Lead acquisition</h4>
        <ul className="flex gap-3.5 type-label-s text-ink-soft">
          <li className="flex items-center gap-1.5">
            <Dot size={8} color="var(--color-ink)" />
            Inbound
          </li>
          <li className="flex items-center gap-1.5">
            <Dot size={8} color="var(--color-violet)" />
            Outbound
          </li>
        </ul>
      </div>
      <div className="relative h-[290px] w-[560px] max-w-full shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-grow="line"
          src="/assets/art/area-chart-560.svg"
          alt="Inbound and outbound leads both rising through October"
          width={560}
          height={290}
          loading="lazy"
          className="size-full"
        />
        <div
          data-grow="pop"
          className="absolute top-[70px] left-[calc(71.43%+12px)] flex flex-col gap-0.5 rounded-[10px] bg-inverse px-2.5 py-2 whitespace-nowrap"
          style={{ "--grow-delay": "1800ms" } as CSSProperties}
        >
          <span className="type-caption text-ink-inverse-muted">Oct 21</span>
          <span className="type-label-s text-white">612 leads</span>
        </div>
      </div>
      <div className="flex justify-between type-caption text-ink-faint">
        {["Oct 1", "Oct 8", "Oct 15", "Oct 22", "Oct 31"].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
    </div>
  );
}

function ConversionFunnel() {
  return (
    <div className="flex w-[300px] shrink-0 flex-col gap-3.5 overflow-clip rounded-2xl bg-surface p-[18px]">
      <div className="flex items-center justify-between">
        <h4 className="type-heading-s">Conversion funnel</h4>
        <Tag tone="lime" dot={null}>
          7.8%
        </Tag>
      </div>
      <dl className="flex flex-col gap-3.5">
        {funnel.map(({ label, value, width, color }) => (
          <div key={label} className="flex flex-col gap-1.5">
            <div className="flex justify-between type-label-s">
              <dt className="text-ink-soft">{label}</dt>
              <dd>{value}</dd>
            </div>
            <div aria-hidden data-grow="x" className={`h-[22px] rounded-md ${color}`} style={{ width }} />
          </div>
        ))}
      </dl>
    </div>
  );
}
