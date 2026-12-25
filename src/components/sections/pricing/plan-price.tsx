"use client";

import { CountUp } from "@/components/motion/count-up";
import { useBilling } from "./billing";

/** Annual billing is 20% cheaper, so the monthly rate is the annual one divided by 0.8. */
function monthlyRate(annualPrice: number) {
  return Math.round(annualPrice / 0.8);
}

/** Seat price that follows the billing toggle. It counts up on scroll first, then swaps with a short rise. */
export function PlanPrice({ annualPrice, noteClassName }: { annualPrice: number; noteClassName: string }) {
  const { period, touched } = useBilling();
  const price = `$${period === "annual" ? annualPrice : monthlyRate(annualPrice)}`;
  const note = `per seat / month, billed ${period === "annual" ? "annually" : "monthly"}`;
  return (
    <div className="flex flex-col gap-1" aria-live="polite">
      <p key={`price-${period}`} className={`type-metric-l ${touched ? rise : ""}`}>
        {touched ? price : <CountUp value={price} />}
      </p>
      <p key={`note-${period}`} className={`type-caption ${noteClassName} ${touched ? rise : ""}`}>
        {note}
      </p>
    </div>
  );
}

const rise =
  "motion-safe:transition-[opacity,translate] motion-safe:duration-[380ms] motion-safe:ease-out-quint motion-safe:starting:translate-y-1.5 motion-safe:starting:opacity-0";
