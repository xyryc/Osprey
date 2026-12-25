import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Accordion, type AccordionEntry } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { site } from "@/lib/site";

const questions: AccordionEntry[] = [
  {
    question: "What counts as a credit?",
    answer:
      "A credit is used when you reveal or export a verified email or phone number. Searching, filtering, scoring and signals never use credits — and unused credits roll over for one month.",
  },
  {
    question: "Can I change plans at any time?",
    answer:
      "Yes. Upgrade or downgrade from your workspace settings whenever you like — changes are prorated to the day and your remaining credits carry over.",
  },
  {
    question: "Do you offer discounts for startups or nonprofits?",
    answer:
      "Yes. Early-stage startups and registered nonprofits get 50% off Growth for the first year. Talk to our team to apply.",
  },
  {
    question: `Where does ${site.name}’s data come from?`,
    answer: `We combine licensed data partners, public company sources and our own crawlers, then verify every email and phone number in real time before you reveal it. ${site.name} is GDPR and CCPA compliant.`,
  },
  {
    question: "Is there a minimum number of seats?",
    answer:
      "No. Starter works for a single seat. Growth and Scale start at three seats so your whole team shares one workspace.",
  },
  {
    question: "How does the 14-day trial work?",
    answer:
      "You get every Growth feature and 250 credits for 14 days, no credit card required. At the end, pick a plan or drop to the free tier — nothing is deleted.",
  },
];

const team = [
  { initials: "JN", className: "bg-amber-soft" },
  { initials: "RB", className: "bg-blue-soft" },
  { initials: "CT", className: "bg-coral-soft" },
];

export function Faq() {
  return (
    <section
      data-section="FAQ"
      className="px-5 pt-10 pb-16 tab:px-8 tab:pt-12 tab:pb-20 desk:px-10 desk:pt-16 desk:pb-[120px]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 tab:gap-10 desk:flex-row desk:items-start desk:gap-16">
        <div className="flex flex-col gap-5 desk:w-[380px]">
          <Reveal className="flex">
            <Tag className="relative hairline">FAQ</Tag>
          </Reveal>
          <Words className="type-display-m tab:max-desk:[&_em]:text-[48px] tab:max-desk:[&_em]:tracking-[-0.01em]">
            Questions, <em>answered.</em>
          </Words>
          <Reveal as="p" delay={0.16} className="max-w-[340px] type-body-m text-ink-soft">
            Everything you need to know about plans, credits and billing.
          </Reveal>
          <Reveal delay={0.24} className="flex flex-col gap-4 rounded-3xl bg-surface p-6">
            <div aria-hidden className="flex">
              {team.map(({ initials, className }) => (
                <span
                  key={initials}
                  className={`flex size-9 items-center justify-center rounded-full type-label-s ${className}`}
                >
                  {initials}
                </span>
              ))}
            </div>
            <h3 className="type-heading-s">Still have questions?</h3>
            <p className="type-body-s text-ink-soft">Our team replies in under 2 hours on business days.</p>
            <ButtonLink href="/contact" size="sm" icon="arrow-up-right" lift>
              Talk to our team
            </ButtonLink>
          </Reveal>
        </div>
        <Reveal delay={0.32} className="desk:flex-1">
          <Accordion items={questions} />
        </Reveal>
      </div>
    </section>
  );
}
