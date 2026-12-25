import type { CSSProperties } from "react";
import { Dot } from "@/components/ui/tag";
import { BentoCard } from "./bento-card";

/** `replies` is the bar height in percent, `target` the marker's offset in px from the top of the bar. */
const weeks = [
  { replies: 46, target: -8 },
  { replies: 65, target: 18 },
  { replies: 89, target: 30 },
  { replies: 75, target: 16 },
  { replies: 60, target: -6 },
  { replies: 81, target: 20 },
];

export function CampaignsCard({ className }: { className?: string }) {
  return (
    <BentoCard
      title="Campaign analytics"
      description="See which sequences book meetings — not just opens."
      className={className}
    >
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
          className="flex h-[157px] items-end gap-[11px] px-1 pb-1 tab:h-[154px] desk:h-44"
        >
          {weeks.map(({ replies, target }, i) => (
            <div
              key={i}
              data-grow="up"
              className="relative flex-1 rounded-t-lg bg-lime"
              style={{ height: `${replies}%`, "--grow-delay": `${i * 110}ms` } as CSSProperties}
            >
              <span
                data-grow="pop"
                className="absolute inset-x-1 h-0.5 rounded-xs bg-ink"
                style={{ top: target, "--grow-delay": "850ms" } as CSSProperties}
              />
            </div>
          ))}
        </div>
        <div aria-hidden className="flex justify-between px-3 type-caption text-ink-faint">
          {weeks.map((_, i) => (
            <span key={i}>W{i + 1}</span>
          ))}
        </div>
      </div>
    </BentoCard>
  );
}
