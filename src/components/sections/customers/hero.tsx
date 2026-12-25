import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Tag } from "@/components/ui/tag";
import { site } from "@/lib/site";

const stats = [
  { value: "4,000+", label: `teams on ${site.name}`, delay: 0.39 },
  { value: "$2.4B", label: "pipeline sourced in 2026", delay: 0.47 },
  { value: "3.2×", label: "average pipeline lift", delay: 0.55 },
  { value: "4.9/5", label: "from 1,200+ reviews", delay: 0.55 },
];

export function Hero() {
  return (
    <section data-section="Hero" className="px-5 py-10 tab:px-8 tab:py-12 desk:px-10 desk:pt-[72px] desk:pb-16">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-[22px]">
        <Reveal on="load" delay={0.15} className="flex">
          <Tag className="relative hairline">Customer stories</Tag>
        </Reveal>
        <Words as="h1" on="load" delay={0.23} className="type-display-xl text-center">
          <span className="block">Teams that stopped</span>
          <em className="block tab:text-[88px] tab:tracking-[-0.02em]">guessing.</em>
        </Words>
        <Reveal as="p" on="load" delay={0.31} className="max-w-[600px] text-center type-body-l text-ink-soft">
          From two-person startups to 400-rep sales floors, here’s how revenue teams use {site.name} to find
          better accounts and close them faster.
        </Reveal>
        <dl className="flex w-full flex-col pt-8 tab:flex-row tab:flex-wrap tab:gap-y-3 desk:flex-nowrap">
          {stats.map(({ value, label, delay }) => (
            <Reveal
              key={value}
              on="load"
              delay={delay}
              className="relative flex flex-col-reverse items-center gap-1 px-6 not-first:after:absolute not-first:after:inset-0 not-first:after:border-l not-first:after:border-line-strong tab:w-[352px] desk:w-auto desk:flex-1"
            >
              <dt className="type-body-s text-ink-soft">{label}</dt>
              <dd className="type-metric-l">
                <CountUp value={value} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
