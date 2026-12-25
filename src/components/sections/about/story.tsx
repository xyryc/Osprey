import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Dot, Tag } from "@/components/ui/tag";

const milestones = [
  {
    year: "2021",
    title: "The spreadsheet",
    text: "Three SDR leaders hack together a hiring-signal alert.",
  },
  {
    year: "2022",
    title: "Seed round",
    text: "$6M to turn alerts into a product. First 100 customers.",
  },
  {
    year: "2023",
    title: "AI scoring",
    text: "Scores trained on each customer’s own wins and losses.",
  },
  { year: "2024", title: "Series A", text: "$14M. Waterfall enrichment and sequences ship." },
  { year: "2025", title: "Copilot", text: "An analyst for every rep, grounded in live signals." },
  { year: "2026", title: "Series B", text: "$28M to go global. 4,000 teams and counting." },
];

export function Story() {
  return (
    <section
      data-section="Story"
      className="overflow-clip bg-surface px-5 py-16 tab:px-8 tab:py-20 desk:px-10 desk:py-24"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 tab:gap-10 desk:gap-12">
        <div className="flex flex-col gap-8 tab:gap-10 desk:flex-row desk:gap-20">
          <div className="flex shrink-0 flex-col items-start gap-[18px] tab:w-[440px]">
            <Reveal className="flex">
              <Tag className="relative hairline">Our story</Tag>
            </Reveal>
            <Words className="type-display-m">
              From a spreadsheet to <em className="tab:text-[48px] tab:tracking-[-0.01em]">a platform.</em>
            </Words>
          </div>
          <Reveal as="p" delay={0.16} className="type-body-l text-ink-soft desk:flex-1">
            Our first version was a shared spreadsheet and a cron job that emailed us whenever a target account
            posted a sales job. It booked more meetings than anything else we tried. We’ve been building on that
            idea — the right signal, at the right moment — ever since.
          </Reveal>
        </div>

        <ol className="flex flex-col desk:flex-row desk:items-start">
          {milestones.map(({ year, title, text }, i) => {
            const latest = i === milestones.length - 1;
            return (
              <Reveal
                as="li"
                key={year}
                delay={Math.min(0.24 + 0.08 * i, 0.4)}
                className="flex gap-4 desk:flex-1 desk:flex-col desk:gap-3 desk:pr-5"
              >
                <div aria-hidden className="shrink-0 pt-1 desk:flex desk:items-center desk:pt-0">
                  <Dot size={12} color={latest ? "var(--color-lime-ink)" : "var(--color-ink)"} />
                  <span data-grow="x" className="hidden h-px flex-1 bg-line-strong desk:block" />
                </div>
                <div className={`flex flex-col gap-1.5 desk:gap-3 desk:pb-0 ${latest ? "" : "pb-8"}`}>
                  <p className="type-mono-s text-ink-soft">{year}</p>
                  <h3 className="type-heading-s">{title}</h3>
                  <p className="type-body-s text-ink-soft">{text}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
