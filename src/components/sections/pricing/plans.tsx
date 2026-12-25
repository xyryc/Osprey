import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";
import { site } from "@/lib/site";
import { PlanPrice } from "./plan-price";

type Plan = {
  name: string;
  summary: string;
  price: { annual: number } | { fixed: string; note: string };
  cta: { label: string; href: string; look: "outline" | "lime" | "dark" };
  featuresTitle: string;
  features: string[];
  popular?: boolean;
};

const plans: Plan[] = [
  {
    name: "Starter",
    summary: "For solo founders testing outbound.",
    price: { fixed: "$0", note: "free forever" },
    cta: { label: "Get started free", href: "/pricing", look: "outline" },
    featuresTitle: "Includes",
    features: ["1 seat", "100 credits / month", "Lead Explorer & filters", "Basic lead scoring", "Chrome extension"],
  },
  {
    name: "Growth",
    summary: "For small teams building a repeatable motion.",
    price: { annual: 79 },
    cta: { label: "Start 14-day trial", href: "/pricing", look: "outline" },
    featuresTitle: "Everything in Starter, plus",
    features: [
      "1,000 credits / seat",
      "Intent signals (6 types)",
      "Waterfall enrichment",
      "Email sequences",
      "CRM sync",
    ],
  },
  {
    name: "Scale",
    summary: "For revenue teams that live in their pipeline.",
    price: { annual: 149 },
    cta: { label: "Start 14-day trial", href: "/pricing", look: "lime" },
    featuresTitle: "Everything in Growth, plus",
    features: [
      "Unlimited exports",
      "All 12 signal types",
      `${site.name} Copilot`,
      "Multichannel sequences",
      "Website visitor ID",
      "Advanced analytics",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    summary: "For orgs with custom data, security and scale.",
    price: { fixed: "Custom", note: "tailored to your team" },
    cta: { label: "Talk to sales", href: "/contact", look: "dark" },
    featuresTitle: "Everything in Scale, plus",
    features: [
      "Custom scoring models",
      "SSO, SCIM & audit logs",
      "Data residency (EU / US)",
      "Dedicated success manager",
      "99.9% uptime SLA",
    ],
  },
];

const includedEverywhere = [
  "GDPR-compliant data",
  "CRM integrations",
  "Chrome extension",
  "Email support",
  "No credit card for trial",
];

const ctaLooks = {
  outline: { variant: "white", lift: true, className: "relative hairline after:border-line-strong min-w-full" },
  lime: { variant: "lime", icon: "arrow-up-right", className: "min-w-full" },
  dark: { variant: "dark", icon: "arrow-up-right", lift: true, className: "min-w-full" },
} as const;

export function Plans() {
  return (
    <section data-section="Plans" className="px-5 pt-2 pb-10 tab:px-8 desk:px-10">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6">
        <Reveal className="flex flex-col gap-4 tab:flex-row tab:flex-wrap tab:items-start desk:flex-nowrap">
          {plans.map((plan, i) => (
            <Reveal
              key={plan.name}
              as="article"
              delay={i * 0.08}
              className="w-full tab:w-[344px] desk:w-auto desk:min-w-0 desk:flex-1"
            >
              <PlanCard plan={plan} />
            </Reveal>
          ))}
        </Reveal>

        <Reveal
          delay={0.08}
          className="grid grid-cols-2 gap-6 tab:flex tab:flex-wrap tab:items-center tab:justify-center"
        >
          <p className="type-label-s text-ink-soft">All plans include</p>
          {includedEverywhere.map((item) => (
            <p key={item} className="flex items-center gap-1.5 type-body-s">
              <Icon name="check" stroke={1.6} className="text-emerald" />
              {item}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const { price, popular } = plan;
  const { href, label, look } = plan.cta;
  const muted = popular ? "text-ink-inverse-muted" : "text-ink-soft";
  return (
    <div
      className={`flex flex-col gap-6 rounded-[28px] p-7 ${popular ? "bg-inverse text-white" : "relative hairline bg-surface"}`}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h2 className="type-heading-m">{plan.name}</h2>
          {popular && (
            <Tag tone="lime" dot={null}>
              Most popular
            </Tag>
          )}
        </div>
        <p className={`type-body-s ${muted}`}>{plan.summary}</p>
      </div>

      {"annual" in price ? (
        <PlanPrice annualPrice={price.annual} noteClassName={muted} />
      ) : (
        <div className="flex flex-col gap-1">
          <p className="type-metric-l">
            <CountUp value={price.fixed} />
          </p>
          <p className={`type-caption ${muted}`}>{price.note}</p>
        </div>
      )}

      <ButtonLink href={href} {...ctaLooks[look]}>
        {label}
      </ButtonLink>

      <div data-grow="x" className={`h-px ${popular ? "bg-line-inverse" : "bg-line"}`} />

      <div className="flex flex-col gap-3">
        <h3 className="type-label-s">{plan.featuresTitle}</h3>
        <ul className="flex flex-col gap-3">
          {plan.features.map((feature) => (
            <li key={feature} className={`flex items-center gap-2.5 type-body-s ${popular ? "" : "text-ink-soft"}`}>
              <Icon name="check" stroke={1.6} className={popular ? "text-lime" : "text-emerald"} />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
