import { Icon } from "@/components/ui/icon";
import { BentoCard } from "./bento-card";

const fields = [
  "Work email",
  "Direct dial",
  "Job changes",
  "Tech stack",
  "Funding",
  "Headcount",
  "Revenue",
  "Social",
];

export function EnrichmentCard({ className }: { className?: string }) {
  return (
    <BentoCard
      tone="violet"
      title="Waterfall enrichment"
      description="We query 30+ data providers in sequence so you get the most accurate record, every time."
      className={className}
    >
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-col items-start gap-3 rounded-2xl bg-surface p-3.5 desk:flex-row desk:items-center">
          <span
            aria-hidden
            className="flex w-9 items-center justify-center rounded-full bg-coral-soft type-label-s desk:h-9"
          >
            AT
          </span>
          <div className="flex flex-col gap-0.5 desk:flex-1">
            <p className="type-label-m">Ava Thompson</p>
            <p className="flex items-center gap-1 type-caption text-ink-soft">
              ava@northwind.co
              <Icon name="check" size={12} stroke={2.4} className="text-emerald" />
            </p>
          </div>
          <span className="rounded-full bg-emerald-soft py-1 pr-2.5 pl-2 type-label-s">98%</span>
        </div>
        <ul className="flex flex-wrap gap-2">
          {fields.map((field) => (
            <li
              key={field}
              className="rounded-full bg-[rgba(255,255,255,0.16)] px-3.5 py-2 type-label-s text-white"
            >
              {field}
            </li>
          ))}
        </ul>
      </div>
    </BentoCard>
  );
}
