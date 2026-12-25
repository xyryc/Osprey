import { Reveal } from "@/components/motion/reveal";
import { wordmarkFonts } from "@/components/ui/customer-logos";

const customers = [
  { name: "Northwind", font: wordmarkFonts.fraunces },
  { name: "HALCYON", font: wordmarkFonts.manrope },
  { name: "lumen", font: wordmarkFonts.dmSans },
  { name: "Meridian", font: wordmarkFonts.newsreader },
  { name: "vertex.io", font: wordmarkFonts.jetbrains },
  { name: "Oakridge", font: wordmarkFonts.jakarta },
  { name: "Parallel", font: wordmarkFonts.instrumentSans },
  { name: "KINETIC", font: wordmarkFonts.plexMono },
];

export function LogoWall() {
  return (
    <section data-section="Logo wall" className="px-5 pt-8 pb-10 tab:px-8 tab:pb-12 desk:px-10 desk:pb-20">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6">
        <Reveal as="p" className="type-mono-s text-ink-soft uppercase">
          Powering revenue teams at
        </Reveal>
        <ul className="grid grid-cols-2 gap-3 tab:grid-cols-3 desk:grid-cols-4">
          {customers.map(({ name, font }, i) => (
            <Reveal
              as="li"
              key={name}
              y={0}
              delay={Math.min(0.08 * (i + 1), 0.4)}
              className={`flex h-20 items-center justify-center rounded-[20px] bg-surface text-[19px]/[22.8px] text-ink-soft tab:h-24 tab:text-[24px]/[28.8px] desk:h-28 ${font}`}
            >
              {name}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
