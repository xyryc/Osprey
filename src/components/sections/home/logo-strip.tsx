import { Reveal } from "@/components/motion/reveal";
import { wordmarkFonts as fonts } from "@/components/ui/customer-logos";

const customers = [
  { name: "Northwind", look: `${fonts.fraunces} text-[26px]/[31.2px]` },
  { name: "HALCYON", look: `${fonts.manrope} text-[22px]/[26.4px]` },
  { name: "lumen", look: `${fonts.dmSans} text-[28px]/[33.6px]` },
  { name: "Meridian", look: `${fonts.newsreader} text-[28px]/[33.6px]` },
  { name: "vertex.io", look: `${fonts.jetbrains} text-[22px]/[26.4px]` },
  { name: "Oakridge", look: `${fonts.jakarta} text-[24px]/[28.8px]` },
  { name: "Parallel", look: `${fonts.instrumentSans} text-[26px]/[31.2px]` },
  { name: "KINETIC", look: `${fonts.plexMono} text-[22px]/[26.4px]` },
];

export function LogoStrip() {
  return (
    <section
      data-section="Logo strip"
      className="px-5 pt-6 pb-16 text-ink-soft tab:px-8 tab:pb-20 desk:px-10 desk:pb-28"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8">
        <Reveal as="p" className="text-center type-label-s">
          Trusted by 4,000+ revenue teams at fast-growing companies
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="grid grid-cols-2 gap-3 tab:grid-cols-4 tab:gap-x-6 tab:gap-y-5 desk:flex desk:items-center desk:justify-between desk:gap-0">
            {customers.map(({ name, look }) => (
              <li key={name} className={`opacity-80 ${look}`}>
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
