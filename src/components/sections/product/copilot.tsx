import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Icon } from "@/components/ui/icon";
import { site } from "@/lib/site";

const prompts = [
  { text: "Which accounts showed intent this week?", delay: 0.24 },
  { text: "Summarise Northwind before my call", delay: 0.32 },
  { text: "Why did Q3 pipeline drop in EMEA?", delay: 0.4 },
  { text: "Find lookalikes of our top 10 customers", delay: 0.4 },
  { text: "Draft a follow-up for Meridian", delay: 0.4 },
];

export function Copilot() {
  return (
    <section
      data-section="Copilot"
      className="overflow-clip bg-inverse px-5 py-16 text-white tab:px-8 tab:py-20 desk:px-10 desk:py-[120px]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-8 tab:gap-10 desk:gap-12">
        <div className="flex w-full flex-col items-center gap-[18px] text-center">
          <Reveal className="flex items-center gap-1.5 rounded-full bg-inverse-raised px-3 py-1.5 type-label-s">
            <Icon name="sparkle" size={12} className="text-lime" />
            {site.name} Copilot
          </Reveal>
          <Words
            as="h2"
            className="type-display-l desk:text-[88px] desk:leading-[91.96px] desk:tracking-[-0.02em]"
          >
            <span className="block">An analyst for every rep,</span>
            <em className="block text-[64px] tracking-[-0.015em] desk:text-[length:inherit] desk:tracking-[inherit]">
              awake at 3 a.m.
            </em>
          </Words>
          <Reveal as="p" delay={0.16} className="max-w-[580px] type-body-l text-ink-inverse-muted">
            Ask anything about your accounts, pipeline or market. Copilot answers with sources and turns the
            answer into a list, a sequence or a report.
          </Reveal>
        </div>

        <ul
          aria-label="Example questions"
          className="flex w-full flex-wrap justify-center gap-2.5 desk:max-w-[900px]"
        >
          {prompts.map(({ text, delay }) => (
            <Reveal
              as="li"
              key={text}
              delay={delay}
              className="relative flex items-center gap-2 rounded-full px-4 py-2.5 type-label-m whitespace-nowrap hairline after:border-line-inverse"
            >
              {text}
              <Icon name="arrow-up-right" size={14} className="text-ink-inverse-muted" />
            </Reveal>
          ))}
        </ul>

        <Reveal
          delay={0.4}
          className="relative flex w-full items-center gap-3 rounded-full bg-inverse-raised py-2 pr-2 pl-6 hairline after:border-line-inverse desk:max-w-[720px]"
        >
          <p className="flex-1 type-body-l text-ink-inverse-muted">Ask Copilot about your pipeline…</p>
          <span aria-hidden className="rounded-full bg-lime p-3 text-ink">
            <Icon name="arrow-up" size={18} stroke={2.2} />
          </span>
        </Reveal>
      </div>
    </section>
  );
}
