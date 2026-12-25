import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Tag } from "@/components/ui/tag";
import { BillingToggle } from "./billing-toggle";

export function Hero() {
  return (
    <section data-section="Hero" className="px-5 py-10 tab:px-8 tab:py-12 desk:px-10 desk:pt-18 desk:pb-14">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-[22px] text-center">
        <Reveal on="load" delay={0.15} className="flex">
          <Tag className="relative hairline">Pricing</Tag>
        </Reveal>
        <Words
          as="h1"
          on="load"
          delay={0.23}
          className="type-display-xl tab:max-desk:[&_em]:text-[88px] tab:max-desk:[&_em]:tracking-[-0.02em]"
        >
          <span className="block">Simple pricing that</span>
          <em className="block">scales with you.</em>
        </Words>
        <Reveal as="p" on="load" delay={0.31} className="max-w-[540px] type-body-l text-ink-soft">
          Start free. Upgrade when your team needs more data, signals and seats. No setup fees, cancel anytime.
        </Reveal>
        <BillingToggle />
      </div>
    </section>
  );
}
