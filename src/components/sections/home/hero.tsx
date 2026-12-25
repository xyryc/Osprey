import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";
import { site } from "@/lib/site";
import { HeroStage } from "./hero-stage";

const reassurances = ["14-day free trial", "No credit card", "SOC 2 Type II"];

export function Hero() {
  return (
    <section data-section="Hero" className="flex flex-col items-center gap-5 pt-10 tab:pt-12 desk:pt-[72px]">
      <Reveal
        on="load"
        delay={0.15}
        className="relative flex items-center gap-2.5 rounded-full bg-surface py-[5px] pr-3.5 pl-[5px] whitespace-pre hairline"
      >
        <Tag tone="lime" dot={null}>
          New
        </Tag>
        <span className="type-label-s text-ink-soft">Signals AI 2.0 — buying intent, in real time</span>
        <Icon name="arrow-right" size={14} className="text-ink-soft" />
      </Reveal>

      <Words as="h1" on="load" delay={0.23} className="px-4 text-center type-display-xl">
        <span className="block">Find the accounts</span>
        <span className="block">
          <em>worth closing</em>.
        </span>
      </Words>

      <Reveal
        as="p"
        on="load"
        delay={0.31}
        className="max-w-[612px] px-4 text-center type-body-l text-ink-soft"
      >
        {site.name} unifies lead discovery, enrichment and AI scoring in one workspace — so your team always knows who
        to call next, and why.
      </Reveal>

      <div className="flex gap-3 pt-3">
        <Reveal on="load" delay={0.39}>
          <ButtonLink href="/pricing" icon="arrow-up-right">
            Start free trial
          </ButtonLink>
        </Reveal>
        <Reveal on="load" delay={0.47} y={12}>
          <ButtonLink href="/contact" variant="white" className="relative hairline after:border-line-strong">
            Book a demo
          </ButtonLink>
        </Reveal>
      </div>

      <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1">
        {reassurances.map((text) => (
          <Reveal as="li" key={text} on="load" delay={0.55} className="flex items-center gap-1.5">
            <Icon name="check" size={14} stroke={2.2} className="text-emerald" />
            <span className="type-body-s whitespace-pre text-ink-soft">{text}</span>
          </Reveal>
        ))}
      </ul>

      <HeroStage />
    </section>
  );
}
