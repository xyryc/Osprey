import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Tag } from "@/components/ui/tag";
import { CampaignsCard } from "./bento-campaigns";
import { CopilotCard } from "./bento-copilot";
import { EnrichmentCard } from "./bento-enrichment";
import { LeadExplorerCard } from "./bento-lead-explorer";
import { PipelineCard } from "./bento-pipeline";
import { ScoringCard } from "./bento-scoring";
import { SignalsCard } from "./bento-signals";

export function FeaturesBento() {
  return (
    <section
      data-section="Features bento"
      className="overflow-clip bg-surface px-5 py-16 tab:px-8 tab:py-20 desk:px-10 desk:py-[120px]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 tab:gap-10 desk:gap-14">
        <div className="flex flex-col items-center gap-[18px] text-center">
          <Reveal className="flex">
            <Tag className="relative hairline">Platform</Tag>
          </Reveal>
          <Words className="type-display-xl-compact max-w-[800px]">
            <span className="block">Everything from first signal</span>
            <span className="block">
              to <em>signed contract</em>.
            </span>
          </Words>
          <Reveal as="p" delay={0.16} className="max-w-[560px] type-body-l text-ink-soft">
            Six tools your team juggles today, rebuilt as one workspace that shares the same data, scoring and
            context.
          </Reveal>
        </div>

        {/* Low threshold: on phones the grid is several screens tall, so 20% of it may never be visible at once. */}
        <Reveal delay={0.24} amount={0.1} className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 desk:flex-row">
            <LeadExplorerCard className="desk:h-[440px] desk:min-w-0 desk:flex-1" />
            <ScoringCard className="desk:h-[440px] desk:w-[400px]" />
          </div>
          <div className="flex flex-col gap-4 tab:flex-row tab:flex-wrap tab:items-start desk:flex-nowrap">
            <SignalsCard className="tab:w-[344px] desk:h-[400px] desk:flex-1" />
            <EnrichmentCard className="tab:w-[344px] desk:h-[400px] desk:flex-1" />
            <CampaignsCard className="tab:w-[344px] desk:h-[400px] desk:flex-1" />
          </div>
          <div className="flex flex-col gap-4 desk:flex-row">
            <PipelineCard className="desk:h-[380px] desk:min-w-0 desk:flex-1" />
            <CopilotCard className="desk:h-[380px] desk:w-[400px]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
