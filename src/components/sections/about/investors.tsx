import { Reveal } from "@/components/motion/reveal";
import { wordmarkFonts } from "@/components/ui/customer-logos";

const investors = [
  { name: "Atlas Ventures", font: wordmarkFonts.fraunces },
  { name: "NORTH PIER", font: wordmarkFonts.manrope },
  { name: "Fieldwork Capital", font: wordmarkFonts.newsreader },
  { name: "lantern/vc", font: wordmarkFonts.jetbrains },
];

export function Investors() {
  return (
    <section data-section="Investors" className="px-5 py-10 tab:px-8 tab:py-12 desk:px-10 desk:py-20">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-7">
        <Reveal as="p" className="type-mono-s text-ink-soft uppercase">
          Backed by investors who’ve built go-to-market teams
        </Reveal>
        <Reveal delay={0.08} className="w-full">
          <ul className="grid grid-cols-2 items-start gap-3 text-[26px]/[31.2px] text-ink-soft tab:flex tab:justify-between">
            {investors.map(({ name, font }) => (
              <li key={name} className={`tab:whitespace-nowrap ${font}`}>
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
