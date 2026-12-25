import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";
import { site } from "@/lib/site";
import { BentoCard } from "./bento-card";

const suggestions = [
  { company: "Northwind Capital", reason: "Series B + 3 pricing visits" },
  { company: "Halcyon Labs", reason: "Hiring SDRs, champion promoted" },
];

export function CopilotCard({ className }: { className?: string }) {
  return (
    <BentoCard
      tone="inverse"
      title={`${site.name} Copilot`}
      badge={
        <Tag tone="lime" dot={null}>
          AI
        </Tag>
      }
      description="Ask your pipeline anything in plain English."
      className={className}
    >
      <div className="flex flex-col gap-3">
        <p className="self-end rounded-[14px] bg-inverse-raised px-3.5 py-2.5 type-body-s text-white">
          Who should I call first today?
        </p>
        <div className="flex flex-col gap-2.5 rounded-2xl bg-inverse-raised p-3.5">
          <div className="flex flex-col gap-2 tab:flex-row tab:items-center">
            <Icon name="sparkle" size={14} className="text-lime" />
            <p className="type-caption text-ink-inverse-muted">
              3 accounts crossed your intent threshold overnight
            </p>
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
    </BentoCard>
  );
}
