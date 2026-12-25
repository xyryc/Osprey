import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { site } from "@/lib/site";

const plans = [
  { name: "Starter", price: "$0", cta: "Get started", href: "/pricing" },
  { name: "Growth", price: "$79 / seat", cta: "Start trial", href: "/pricing" },
  { name: "Scale", price: "$149 / seat", cta: "Start trial", href: "/pricing" },
  { name: "Enterprise", price: "Custom", cta: "Talk to sales", href: "/contact" },
];

/** Phones only have room for Growth and Scale. */
const column = (index: number) => (index === 0 || index === 3 ? "hidden tab:table-cell" : "");
const highlighted = (index: number) => index === 2;

/** One value per plan: included, not included, or a short text. */
type Row = { feature: string; values: [Value, Value, Value, Value] };
type Value = boolean | string;

const groups: { name: string; rows: Row[] }[] = [
  {
    name: "Data & discovery",
    rows: [
      { feature: "Contact & company search", values: [true, true, true, true] },
      { feature: "Monthly credits", values: ["100", "1,000 / seat", "Unlimited", "Custom"] },
      { feature: "Lookalike search", values: [false, true, true, true] },
      { feature: "Waterfall enrichment", values: [false, true, true, true] },
    ],
  },
  {
    name: "Scoring & signals",
    rows: [
      { feature: "AI lead scoring", values: ["Basic", true, true, "Custom models"] },
      { feature: "Intent signals", values: [false, "6 types", "12 types", "12 + custom"] },
      { feature: "Website visitor ID", values: [false, false, true, true] },
    ],
  },
  {
    name: "Engagement",
    rows: [
      { feature: "Email sequences", values: [false, true, true, true] },
      { feature: "Multichannel sequences", values: [false, false, true, true] },
      { feature: `${site.name} Copilot`, values: [false, false, true, true] },
    ],
  },
  {
    name: "Admin & security",
    rows: [
      { feature: "CRM sync", values: [false, true, true, true] },
      { feature: "SSO & SCIM", values: [false, false, false, true] },
      { feature: "Support", values: ["Email", "Email & chat", "Priority", "Dedicated CSM"] },
    ],
  },
];

export function ComparePlans() {
  return (
    <section data-section="Compare plans" className="px-5 py-10 tab:px-8 tab:py-12 desk:px-10 desk:py-16">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8">
        <Reveal as="p" delay={0.08} className="type-body-s text-ink-soft tab:hidden">
          Showing Growth vs. Scale. See all four plans above.
        </Reveal>
        <Words
          delay={0}
          className="type-display-m tab:max-desk:[&_em]:text-[48px] tab:max-desk:[&_em]:tracking-[-0.01em]"
        >
          Compare <em>every feature</em>
        </Words>
        <Reveal
          delay={0.16}
          className="overflow-clip rounded-[28px] bg-surface px-1 pt-2 pb-4 tab:px-2 tab:zoom-[0.6] desk:zoom-[1]"
        >
          <table className="w-full table-fixed border-separate border-spacing-0">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="w-[37.43%] py-5 pr-2 pl-3 text-left align-top type-mono-s text-ink-faint uppercase tab:w-[360px] tab:px-5"
                >
                  Plans
                </th>
                {plans.map((plan, i) => (
                  <th key={plan.name} scope="col" className={`p-0 align-top ${column(i)}`}>
                    <div
                      className={`flex flex-col items-center gap-0.5 px-1 py-5 tab:px-4 ${highlighted(i) ? "rounded-t-[20px] bg-lime-soft" : ""}`}
                    >
                      <span className="type-heading-s">{plan.name}</span>
                      <span className="type-caption text-ink-soft">{plan.price}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            {groups.map((group) => (
              <tbody key={group.name}>
                <tr className="relative">
                  <th
                    scope="rowgroup"
                    colSpan={3}
                    className="px-3 py-2.5 text-left type-mono-s text-ink-soft uppercase tab:px-5"
                  >
                    <span aria-hidden className="absolute inset-0 rounded-xl bg-subtle" />
                    <span className="relative">{group.name}</span>
                  </th>
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.feature} className="relative">
                    <th scope="row" className="py-3.5 pr-2 pl-3 text-left align-top type-body-s tab:px-5">
                      {row.feature}
                      <span aria-hidden className="pointer-events-none absolute inset-0 border-b border-line" />
                    </th>
                    {row.values.map((value, i) => (
                      <td key={plans[i].name} className={`p-0 align-top ${column(i)}`}>
                        <div
                          className={`flex justify-center px-1 py-3.5 tab:px-4 ${highlighted(i) ? "bg-lime-soft" : ""}`}
                        >
                          <CellValue value={value} />
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
            <tfoot>
              <tr>
                <td />
                {plans.map((plan, i) => (
                  <td key={plan.name} className={`p-0 pt-4 ${column(i)}`}>
                    <div className="flex justify-center">
                      <ButtonLink
                        href={plan.href}
                        size="sm"
                        lift
                        variant={highlighted(i) ? "dark" : "white"}
                        className={highlighted(i) ? "" : "relative hairline after:border-line-strong"}
                      >
                        {plan.cta}
                      </ButtonLink>
                    </div>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

function CellValue({ value }: { value: Value }) {
  if (typeof value === "string") return <span className="type-label-s">{value}</span>;
  if (!value)
    return (
      <span role="img" aria-label="Not included" className="type-body-s text-ink-faint">
        –
      </span>
    );
  return (
    <span role="img" aria-label="Included" className="text-emerald">
      <Icon name="check" stroke={1.6} />
    </span>
  );
}
