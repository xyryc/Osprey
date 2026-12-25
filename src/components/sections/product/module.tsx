import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Icon } from "@/components/ui/icon";

/** The six platform modules, in page order. */
export const modules = ["Discover", "Score", "Signals", "Enrich", "Engage", "Analyze"] as const;
export type ModuleName = (typeof modules)[number];

/** Section id the module menu scrolls to. */
export const moduleId = (name: ModuleName) => name.toLowerCase();

/** Width of the 540px tall artboard on tablets, and where it sits inside the wider visual. */
const tabletCanvas = {
  left: "tab:justify-start",
  center: "tab:justify-center",
  wide: "tab:justify-center tab:*:w-[768px]",
} as const;

type Props = {
  name: ModuleName;
  /** Heading text; wrap the italic part in <em>. */
  heading: ReactNode;
  body: string;
  points: readonly string[];
  /** Visual on the left (above the copy on small screens), on the grey canvas background. */
  visualFirst?: boolean;
  /** Background of the visual, e.g. "bg-subtle". */
  visualClassName: string;
  /** Raise the whole visual into place instead of only fading in what is inside it. */
  visualRise?: boolean;
  canvas?: keyof typeof tabletCanvas;
  /** Section padding overrides. */
  className?: string;
  /**
   * The mockup. Position it absolutely on a 680x540 artboard (768 wide on tablets with canvas="wide");
   * phones show the artboard at 60%, centred.
   */
  children: ReactNode;
};

/** One module row: copy column plus visual, side by side on desktop and stacked below that. */
export function Module({
  name,
  heading,
  body,
  points,
  visualFirst = false,
  visualClassName,
  visualRise = false,
  canvas = "left",
  className = "pt-16 pb-16",
  children,
}: Props) {
  const start = visualFirst ? 0.08 : 0;
  const visualDelay = visualFirst ? 0 : 0.32;
  const number = String(modules.indexOf(name) + 1).padStart(2, "0");

  const copy = (
    <div className="flex w-full flex-col items-start gap-5 desk:w-[440px] desk:shrink-0">
      <Reveal delay={start} className="flex items-center gap-2.5">
        <span aria-hidden className="size-2 rounded-xs bg-lime-ink" />
        <span className="type-mono-s whitespace-pre text-ink-soft uppercase">
          {number} — {name}
        </span>
      </Reveal>
      <Words
        delay={start + 0.08}
        className="max-w-[440px] type-display-m tab:[&_em]:text-[48px] tab:[&_em]:tracking-[-0.01em]"
      >
        {heading}
      </Words>
      <Reveal as="p" delay={start + 0.16} className="max-w-[440px] type-body-l text-ink-soft">
        {body}
      </Reveal>
      <Reveal delay={start + 0.24}>
        <ul className="flex flex-col gap-3 pt-1">
          {points.map((point) => (
            <li key={point} className="flex items-center gap-2.5 type-body-m">
              <span className="rounded-full bg-lime p-[3px]">
                <Icon name="check" size={12} stroke={1.5} />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );

  const frame = `flex h-[324px] w-full min-w-0 justify-center overflow-clip rounded-[19px] tab:h-[540px] tab:rounded-[32px] desk:flex-1 desk:justify-center ${tabletCanvas[canvas]} ${visualClassName}`;
  const artboard = (
    <Reveal
      y={0}
      delay={visualDelay}
      className="relative h-[540px] w-[680px] shrink-0 zoom-[0.6] tab:zoom-[1] desk:w-[680px]"
    >
      {children}
    </Reveal>
  );
  const visual = visualRise ? (
    <Reveal delay={visualDelay} className={frame}>
      {artboard}
    </Reveal>
  ) : (
    <div className={frame}>{artboard}</div>
  );

  return (
    <section
      id={moduleId(name)}
      data-section={`Module/${name}`}
      className={`overflow-clip px-5 tab:px-8 tab:py-20 desk:px-10 desk:py-24 ${visualFirst ? "bg-canvas" : "bg-surface"} ${className}`}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 tab:gap-10 desk:flex-row desk:items-center desk:gap-20">
        {visualFirst ? visual : copy}
        {visualFirst ? copy : visual}
      </div>
    </section>
  );
}
