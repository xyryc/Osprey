import { Icon } from "@/components/ui/icon";
import { site } from "@/lib/site";
import { Module } from "./module";

const filters = [
  { field: "Industry", operator: "is", values: ["Fintech", "Insurtech"] },
  { field: "Headcount", operator: "between", values: ["50", "500"] },
  { field: "Hiring for", operator: "any of", values: ["SDR", "AE"] },
  { field: "Funding", operator: "raised in", values: ["Last 6 months"] },
  { field: "Tech stack", operator: "includes", values: ["CRM", "Sequencer"] },
];

export function Discover() {
  return (
    <Module
      name="Discover"
      heading={
        <>
          Describe your ICP. We’ll find <em>every account</em> that fits.
        </>
      }
      body={`Build filters in plain language or point-and-click. ${site.name} searches 60M companies and keeps your lists fresh as the market moves.`}
      points={[
        "70+ firmographic and technographic filters",
        "Lookalike search from your best customers",
        "Saved lists that refresh automatically",
      ]}
      visualClassName="bg-subtle"
      visualRise
      canvas="center"
      className="pt-16 pb-[34px]"
    >
      <FilterBuilder />
      <p className="absolute top-[38px] left-[352px] flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-2 type-label-s whitespace-pre shadow-float tab:left-[263px] desk:top-[42px] desk:left-[314px]">
        <Icon name="sparkle" size={12} />
        Lookalike of 12 best customers
      </p>
    </Module>
  );
}

function FilterBuilder() {
  return (
    <div className="absolute top-[75px] left-[110px] flex w-[460px] flex-col items-start gap-3 hairline rounded-[22px] bg-surface p-5 shadow-float tab:left-[119px] desk:top-[85.6px] desk:left-[110px]">
      <div className="flex w-full items-center justify-between">
        <h3 className="flex items-center gap-2 type-heading-s">
          <Icon name="filter" />
          Ideal customer profile
        </h3>
        <span className="type-label-s text-ink-soft">Clear all</span>
      </div>
      {filters.map(({ field, operator, values }) => (
        <div key={field} className="flex w-full items-center gap-2 rounded-xl bg-subtle px-2.5 py-2">
          <span className="relative hairline rounded-lg bg-surface px-2 py-1 type-label-s">{field}</span>
          <span className="type-body-s text-ink-soft">{operator}</span>
          {values.map((value) => (
            <span
              key={value}
              className="flex items-center gap-1 rounded-lg bg-lime-soft py-1 pr-1.5 pl-2 type-label-s"
            >
              {value}
              <Icon name="x" size={10} className="text-ink-soft" />
            </span>
          ))}
        </div>
      ))}
      <p className="flex items-center gap-1.5 px-1 py-0.5 type-label-s text-ink-soft">
        <Icon name="plus" size={12} />
        Add filter
      </p>
      <div className="relative flex w-full items-center justify-between hairline pt-3 after:border-0 after:border-t">
        <div>
          <p className="type-label-m">2,481 companies</p>
          <p className="type-caption text-ink-soft">18,904 contacts · updated 4m ago</p>
        </div>
        <span className="rounded-full bg-ink px-4 py-[9px] type-label-s text-white">Show results</span>
      </div>
    </div>
  );
}
