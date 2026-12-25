import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { site } from "@/lib/site";

const steps = [
  {
    title: "Pick a 30-minute slot",
    text: "Choose a time that suits you — we’ll send a calendar invite instantly.",
  },
  {
    title: "We prep your account list",
    text: "A specialist loads 50 real accounts that match your ICP before the call.",
  },
  {
    title: `See ${site.name} on your data`,
    text: "A live walkthrough, pricing for your team, and a 14-day trial if it’s a fit.",
  },
];

export function NextSteps() {
  return (
    <section
      data-section="What happens next"
      className="bg-surface px-5 py-16 tab:px-8 tab:py-20 desk:px-10 desk:py-24"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7">
        <Words
          delay={0}
          className="type-display-m tab:max-desk:[&_em]:text-[48px] tab:max-desk:[&_em]:tracking-[-0.01em]"
        >
          What happens <em>next</em>
        </Words>
        <ol className="flex flex-col gap-7">
          {steps.map((step, i) => (
            <Reveal
              key={step.title}
              as="li"
              delay={(i + 1) * 0.08}
              className="relative hairline flex flex-col gap-5 pb-5 after:border-0 after:border-b tab:flex-row"
            >
              <span aria-hidden className="type-mono-s text-lime-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="type-heading-m">{step.title}</h3>
                <p className="type-body-m text-ink-soft">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
