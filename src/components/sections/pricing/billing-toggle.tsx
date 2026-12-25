"use client";

import { Reveal } from "@/components/motion/reveal";
import { useBilling } from "./billing";

const pill =
  "relative flex cursor-pointer items-center rounded-full pl-5 type-label-m text-ink-soft transition-colors duration-250 has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink";

export function BillingToggle() {
  const { period, choose } = useBilling();
  return (
    <div
      role="radiogroup"
      aria-label="Billing period"
      className="relative hairline flex items-center gap-1 rounded-full bg-surface p-1"
    >
      <label className={`${pill} py-2.5 pr-5`}>
        <input
          type="radio"
          name="billing"
          className="sr-only"
          checked={period === "monthly"}
          onChange={() => choose("monthly")}
        />
        <Reveal as="span" on="load" delay={0.39} className="block">
          Monthly
        </Reveal>
      </label>
      <label className={`${pill} gap-2.5 py-1.5 pr-1.5`}>
        <input
          type="radio"
          name="billing"
          className="sr-only"
          checked={period === "annual"}
          onChange={() => choose("annual")}
        />
        Annual
        <span className="rounded-full bg-lime px-2.5 py-1 type-label-s text-ink">Save 20%</span>
      </label>
    </div>
  );
}
