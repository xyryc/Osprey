import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { site } from "@/lib/site";
import Link from "next/link";
import { TourLeads } from "./tour-leads";
import { TourOverview } from "./tour-overview";
import { TourPipeline } from "./tour-pipeline";
import { TourReports } from "./tour-reports";
import { TourStage } from "./tour-stage";

const steps = [
  {
    title: "Define your ICP",
    text: `Describe your best customers in plain language. ${site.name} turns it into precise, living filters.`,
  },
  {
    title: "Let signals do the digging",
    text: "We watch funding, hiring, tech and web activity, then score every account overnight.",
  },
  {
    title: "Engage with context",
    text: "Push ranked leads to sequences or your CRM with talking points already written.",
  },
];

export function ProductTour() {
  return (
    <section
      data-section="Product tour"
      className="overflow-x-clip bg-inverse px-5 py-16 tab:px-8 tab:py-20 desk:px-10 desk:py-[120px]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 tab:gap-10 desk:gap-14">
        <TourStage
          heading={
            <div className="flex max-w-[700px] flex-col items-start gap-[18px]">
              <Reveal y={0} className="flex">
                <Link href="/product" className="rounded-full bg-inverse-raised px-3 py-1.5 type-label-s text-white">
                  Product tour
                </Link>
              </Reveal>
              <Words className="type-display-xl-compact text-white">
                <span className="block">One command center</span>
                <span className="block">
                  for your <em>whole revenue team</em>.
                </span>
              </Words>
            </div>
          }
          panels={{
            overview: <TourOverview />,
            leads: <TourLeads />,
            pipeline: <TourPipeline />,
            reports: <TourReports />,
          }}
        />
        <Reveal delay={0.32}>
          <ol className="flex flex-col gap-6 tab:flex-row tab:flex-wrap desk:flex-nowrap">
            {steps.map(({ title, text }, i) => (
              <Reveal
                key={title}
                as="li"
                delay={0.4}
                className="relative hairline flex flex-col gap-3 pt-6 after:border-0 after:border-t after:border-line-inverse tab:w-[340px] desk:w-auto desk:flex-1"
              >
                <span aria-hidden className="type-mono-s text-lime">
                  0{i + 1}
                </span>
                <h3 className="type-heading-m text-white">{title}</h3>
                <p className="type-body-m text-ink-inverse-muted">{text}</p>
              </Reveal>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
