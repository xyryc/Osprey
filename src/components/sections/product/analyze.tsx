import type { CSSProperties } from "react";
import { Module } from "./module";
import { StatusPill } from "./status-pill";

/** Bar widths in px for each quarter. */
const sequences = [
  { name: "Series B fintech", q3: 167, q4: 282, change: "+68%" },
  { name: "Hiring signal", q3: 128, q4: 224, change: "+76%" },
  { name: "Web visitors", q3: 97, q4: 194, change: "+100%" },
  { name: "Lookalikes", q3: 79, q4: 119, change: "+50%" },
  { name: "Re-engage", q3: 53, q4: 66, change: "+25%" },
];

const totals = [
  { label: "Meetings", value: "201" },
  { label: "Reply rate", value: "11.4%" },
  { label: "Pipeline", value: "$3.9M" },
];

export function Analyze() {
  return (
    <Module
      name="Analyze"
      visualFirst
      visualClassName="bg-surface"
      heading={
        <>
          See what books meetings — <em>and what doesn’t</em>.
        </>
      }
      body="Attribution from first signal to closed-won. Compare sequences, segments and reps side by side, then double down on what works."
      points={[
        "Signal-to-revenue attribution",
        "Sequence and rep leaderboards",
        "Scheduled reports to your inbox",
      ]}
    >
      <SequenceComparison />
    </Module>
  );
}

function SequenceComparison() {
  return (
    <div className="absolute top-[90.5px] left-[95.7px] flex w-[520px] flex-col gap-4 rounded-[22px] bg-subtle p-[22px] shadow-float zoom-[0.9577] tab:top-[86px] tab:left-20 tab:zoom-[1]">
      <div className="flex items-center justify-between">
        <h3 className="type-heading-s">Meetings by sequence</h3>
        <div className="flex gap-3 type-label-s text-ink-soft">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-xs bg-line-strong" />
            Q3
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-xs bg-lime-ink" />
            Q4
          </span>
        </div>
      </div>
      <ul className="flex flex-col gap-4">
        {sequences.map(({ name, q3, q4, change }) => (
          <li key={name} className="flex items-center gap-3">
            <p className="w-[120px] type-label-s text-ink-soft">{name}</p>
            <div className="flex flex-1 flex-col gap-1">
              <Bar width={q3} className="bg-line-strong" />
              <Bar width={q4} className="bg-lime" delay={110} />
            </div>
            <StatusPill>{change}</StatusPill>
          </li>
        ))}
      </ul>
      <dl className="flex gap-2.5">
        {totals.map(({ label, value }) => (
          <div key={label} className="flex-1 rounded-xl bg-surface p-3">
            <dt className="type-caption text-ink-soft">{label}</dt>
            <dd className="mt-0.5 text-[20px] leading-[26px] font-medium tracking-[-0.01em]">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Bar({ width, delay = 0, className }: { width: number; delay?: number; className: string }) {
  return (
    <div
      data-grow="x"
      className={`h-[12.2px] rounded-sm tab:h-3 ${className}`}
      style={{ width, "--grow-delay": `${delay}ms` } as CSSProperties}
    />
  );
}
