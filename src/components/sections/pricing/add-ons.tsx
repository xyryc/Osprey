import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Icon, type IconName } from "@/components/ui/icon";

type AddOn = { name: string; summary: string; price: string; unit: string; icon: IconName; iconClassName: string };

const addOns: AddOn[] = [
  {
    name: "Extra credits",
    summary: "Top up enrichment and export credits without changing plans.",
    price: "$40",
    unit: "per 1,000 credits",
    icon: "database",
    iconClassName: "bg-violet-soft text-violet",
  },
  {
    name: "Website visitor ID",
    summary: "Reveal the companies visiting your site, matched to accounts.",
    price: "$199",
    unit: "per month",
    icon: "globe",
    iconClassName: "bg-coral-soft text-coral",
  },
  {
    name: "Onboarding & migration",
    summary: "White-glove setup, CRM cleanup and team training.",
    price: "$1,500",
    unit: "one-time",
    icon: "users",
    iconClassName: "bg-blue-soft text-blue",
  },
];

export function AddOns() {
  return (
    <section data-section="Add-ons" className="px-5 py-10 tab:px-8 tab:py-12 desk:px-10 desk:py-16">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8">
        <div className="flex flex-col desk:flex-row desk:items-end desk:justify-between">
          <Words
            delay={0}
            className="type-display-m tab:max-desk:[&_em]:text-[48px] tab:max-desk:[&_em]:tracking-[-0.01em]"
          >
            Add-ons for <em>any plan</em>
          </Words>
          <Reveal as="p" delay={0.08} className="type-body-m text-ink-soft">
            Bolt on what you need, when you need it.
          </Reveal>
        </div>
        <Reveal
          delay={0.16}
          className="flex flex-col gap-4 tab:flex-row tab:flex-wrap tab:items-start desk:flex-nowrap"
        >
          {addOns.map((addOn, i) => (
            <Reveal
              key={addOn.name}
              as="article"
              delay={0.16 + i * 0.08}
              className="flex w-full flex-col gap-6 rounded-3xl bg-surface p-7 tab:w-[344px] desk:w-auto desk:flex-1"
            >
              <span className={`w-max rounded-[14px] p-3 ${addOn.iconClassName}`}>
                <Icon name={addOn.icon} size={20} />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="type-heading-m">{addOn.name}</h3>
                <p className="type-body-s text-ink-soft">{addOn.summary}</p>
              </div>
              <div className="relative hairline flex items-end justify-between pt-4 after:border-0 after:border-t">
                <p className="flex flex-col gap-1.5 tab:flex-row tab:items-end">
                  <span className="type-metric-m">{addOn.price}</span>
                  <span className="type-caption text-ink-soft">{addOn.unit}</span>
                </p>
                <Icon name="arrow-up-right" size={18} />
              </div>
            </Reveal>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
