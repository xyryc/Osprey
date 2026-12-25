import type { ReactNode } from "react";
import { HeroPhone } from "./hero-phone";
import {
  LeadScoreWidget,
  MeetingsWidget,
  NewLeadsWidget,
  RatingWidget,
  SignalWidget,
  VerifiedChip,
} from "./hero-widgets";

/** Phone mockup that drifts on scroll, with fixed widgets around it. Decorative, so it is one image to screen readers. */
export function HeroStage() {
  return (
    <div
      role="img"
      aria-label="Phone app showing this week's pipeline and hot leads, surrounded by score, meeting and buying signal cards"
      className="relative h-[397px] w-full max-w-[390px] overflow-clip select-none tab:h-[461px] tab:max-w-[768px] desk:h-[640px] desk:max-w-[1312px]"
    >
      <div className="absolute inset-y-0 left-1/2 w-[893px] -translate-x-1/2 tab:w-[1037px] desk:w-[1440px]">
        <Backdrop
          src="/assets/art/canvas-orbit-ring.webp"
          depth={0.04}
          className="top-[43px] size-[732px] tab:top-[50px] tab:size-[850px] desk:top-[70px] desk:size-[1180px]"
        />
        <Backdrop
          src="/assets/art/canvas-glow-arc-900.svg"
          depth={0.08}
          className="top-[87px] size-[558px] tab:top-[101px] tab:size-[648px] desk:top-[140px] desk:size-[900px]"
        />

        <Layer
          depth={-0.06}
          className="top-[35px] ml-[-93px] tab:top-10 tab:ml-[-108px] desk:top-14 desk:ml-[-150px]"
        >
          <HeroPhone />
        </Layer>
        <Layer
          className="top-10 ml-[-183px] tab:top-[50px] tab:ml-[-354px] desk:top-[70px] desk:ml-[-520px]"
        >
          <LeadScoreWidget />
        </Layer>
        <Layer
          className="top-[234px] ml-[-183px] tab:top-[238px] tab:ml-[-354px] desk:top-[330px] desk:ml-[-570px]"
        >
          <MeetingsWidget />
        </Layer>
        <Layer
          className="hidden tab:top-[186px] tab:ml-[-338px] tab:block desk:top-[258px] desk:ml-[-470px]"
        >
          <RatingWidget />
        </Layer>
        <Layer
          className="top-[155px] ml-7 tab:top-[50px] tab:ml-[174px] desk:top-[70px] desk:ml-[270px]"
        >
          <NewLeadsWidget />
        </Layer>
        <Layer
          className="hidden tab:top-[216px] tab:ml-[145px] tab:block desk:top-[300px] desk:ml-[290px]"
        >
          <SignalWidget />
        </Layer>
        <Layer
          className="hidden tab:top-[374px] tab:ml-[130px] tab:block desk:top-[520px] desk:ml-[180px]"
        >
          <VerifiedChip />
        </Layer>

        <div className="absolute inset-x-0 bottom-0 h-[99px] bg-linear-to-b/srgb from-canvas/0 to-canvas tab:h-[115px] desk:h-40" />
      </div>
    </div>
  );
}

/*
 * SiteMotion sets inline styles and attributes on [data-parallax] and [data-grow] elements, possibly before React
 * hydrates this part of the page, hence suppressHydrationWarning here and in the phone and widgets.
 */

/** Positioned from the stage centre; contents are drawn at desktop size and shrunk on smaller screens. */
function Layer({ depth, className, children }: { depth?: number; className: string; children: ReactNode }) {
  return (
    <div data-parallax={depth} suppressHydrationWarning className={`absolute left-1/2 ${className}`}>
      <div className="w-max zoom-[0.62] tab:zoom-[0.72] desk:zoom-[1]">{children}</div>
    </div>
  );
}

function Backdrop({ src, depth, className }: { src: string; depth: number; className: string }) {
  return (
    <div className={`absolute left-1/2 -translate-x-1/2 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img data-parallax={depth} suppressHydrationWarning src={src} alt="" className="size-full" />
    </div>
  );
}
