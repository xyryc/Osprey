import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";

const facts = [
  { label: "Founded in Berlin", value: "2021" },
  { label: "People on the team", value: <CountUp value="84" /> },
  { label: "Raised to date", value: <CountUp value="$48M" />, highlight: true },
  { label: "Customer teams", value: <CountUp value="4,000+" /> },
];

export function Facts() {
  return (
    <section data-section="Facts" className="px-5 pb-16 tab:px-8 tab:pb-20 desk:px-10 desk:pb-24">
      <dl className="mx-auto grid max-w-[1200px] grid-cols-2 items-start gap-3 tab:grid-cols-[repeat(2,346px)] desk:grid-cols-4 desk:gap-4">
        {facts.map(({ label, value, highlight }, i) => (
          <Reveal
            key={label}
            delay={0.08 * i}
            className={`flex flex-col gap-6 rounded-3xl p-7 tab:gap-8 desk:gap-10 ${highlight ? "bg-lime" : "bg-surface"}`}
          >
            <dt className="type-label-s text-ink-soft">{label}</dt>
            <dd className="type-metric-l break-words">{value}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
