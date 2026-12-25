import type { CSSProperties } from "react";
import { CountUp } from "@/components/motion/count-up";
import { BentoCard } from "./bento-card";

const factors = [
  { label: "ICP fit", value: 96 },
  { label: "Buying intent", value: 88 },
  { label: "Engagement", value: 74 },
  { label: "Timing", value: 81 },
];

export function ScoringCard({ className }: { className?: string }) {
  return (
    <BentoCard
      tone="outline"
      title="AI lead scoring"
      description="Every account gets a 0–100 score from fit, intent and engagement — with the reasons spelled out."
      className={className}
    >
      <div className="flex flex-col gap-2.5">
        <Gauge />
        <dl className="flex flex-col gap-2.5">
          {factors.map(({ label, value }, i) => (
            <div key={label}>
              <div className="flex justify-between type-label-s">
                <dt className="text-ink-soft">{label}</dt>
                <dd>{value}</dd>
              </div>
              <div aria-hidden className="mt-1.5 h-[5px] overflow-clip rounded-[3px] bg-muted tab:h-1.5">
                <div className="h-full tab:max-w-[344px]">
                  <div
                    data-grow="x"
                    className="h-full rounded-[3px] bg-ink"
                    style={{ width: `${value}%`, "--grow-delay": `${i * 110}ms` } as CSSProperties}
                  />
                </div>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </BentoCard>
  );
}

function Gauge() {
  return (
    <div className="flex h-[119px] justify-center pt-[5px] tab:h-[140px] tab:w-[344px] tab:pt-1.5">
      <div className="relative h-[109px] w-[204px] tab:h-32 tab:w-60">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-grow="line"
          src="/assets/art/gauge-240.svg"
          alt=""
          width={240}
          height={128}
          loading="lazy"
          className="size-full"
        />
        <p className="absolute top-[51px] left-[76px] text-[40.74px]/[44.14px] font-medium tracking-[-0.03em] tab:top-[60px] tab:left-[91px] tab:text-[44px]/[48px] desk:text-[48px]/[52px]">
          <CountUp value="92" />
        </p>
        <p className="absolute top-[95px] left-[69px] text-[9.34px]/[11.88px] whitespace-nowrap text-ink-soft tab:top-28 tab:left-[83px] tab:text-[11px]/[14px]">
          Hot · call today
        </p>
      </div>
    </div>
  );
}
