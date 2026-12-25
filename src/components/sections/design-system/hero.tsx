import { Dot } from "@/components/ui/tag";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section data-section="Hero" className="px-5 pt-14 pb-[72px] tab:px-10">
      <div className="mx-auto flex max-w-[1120px] flex-col items-start gap-5">
        <p className="relative hairline flex items-center gap-2 rounded-full bg-surface py-1.5 pr-3 pl-2.5 type-label-s">
          <Dot color="var(--color-lime)" size={8} />
          Design system
        </p>
        <h1 className="type-display-m tab:text-[52px]/[56px] tab:tracking-[-0.015em] desk:text-[88px]/[91.96px] desk:tracking-[-0.02em]">
          Colour & type,
          <br />
          in one place.
        </h1>
        <p className="max-w-[580px] type-body-l text-ink-soft">
          Every colour token and text style that builds {site.wordmark}. Change a style here once and it updates
          across every page of the site.
        </p>
      </div>
    </section>
  );
}
