import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Icon } from "@/components/ui/icon";
import { site } from "@/lib/site";
import { DemoForm } from "./demo-form";
import { Initials } from "./initials";

const takeaways = [
  "A scored list of 50 accounts in your ICP",
  "A teardown of your current outbound stack",
  "Pricing tailored to your team size",
];

const specialists = [
  { initials: "JN", tone: "amber", delay: 0.32 },
  { initials: "RB", tone: "blue", delay: 0.4 },
  { initials: "CT", tone: "coral", delay: 0.4 },
] as const;

export function RequestDemo() {
  return (
    <section data-section="Request a demo" className="px-5 py-16 tab:px-8 tab:py-20 desk:px-10 desk:py-[120px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 desk:flex-row desk:items-start">
        <div className="flex flex-col gap-6 overflow-clip rounded-[32px] bg-inverse px-6 py-12 text-white tab:px-8 desk:flex-1 desk:gap-0 desk:px-12">
          <div className="flex flex-col items-start gap-5">
            <Reveal y={0}>
              <Link
                href="/contact"
                className="block rounded-full bg-inverse-raised px-3 py-1.5 type-label-s transition-[translate] duration-[350ms] ease-out-quint hover:-translate-y-0.5"
              >
                Request a demo
              </Link>
            </Reveal>
            <Words className="max-w-[520px] type-display-xl-compact">
              <span className="block">{`See ${site.name} on`}</span>
              <span className="block">
                <em>your own</em> pipeline.
              </span>
            </Words>
            <Reveal as="p" y={0} delay={0.16} className="max-w-[480px] type-body-l text-ink-inverse-muted">
              A 30-minute walkthrough tailored to your market. We’ll load real accounts that match your ICP — not
              a canned demo.
            </Reveal>
            <Reveal y={0} delay={0.24}>
              <ul className="flex flex-col gap-3.5 pt-3">
                {takeaways.map((text) => (
                  <li key={text} className="-mr-1 flex items-center gap-3 type-body-m">
                    <span className="rounded-full bg-lime p-1 text-ink">
                      <Icon name="check" size={12} stroke={1.5} />
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="flex items-center gap-4 pt-12">
            <div className="flex">
              {specialists.map(({ initials, tone, delay }) => (
                <Reveal key={initials} y={0} delay={delay}>
                  <Initials tone={tone} size={34}>
                    {initials}
                  </Initials>
                </Reveal>
              ))}
            </div>
            <Reveal y={0} delay={0.4} className="-mr-1 flex flex-col gap-0.5">
              <p className="type-label-m">Talk to a product specialist</p>
              <p className="flex items-center gap-1.5 type-caption text-ink-inverse-muted">
                <Icon name="clock" size={12} />
                Average reply time under 2 hours
              </p>
            </Reveal>
          </div>
        </div>

        <DemoForm />
      </div>
    </section>
  );
}
