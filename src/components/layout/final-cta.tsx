import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { site } from "@/lib/site";

const pop = { duration: 1, ease: [0.34, 1.4, 0.64, 1] as const, y: 40, scale: 0.86 };

/** Closing banner shared by Home, Product, Customers and Pricing. `whiteOutline` brightens the second button. */
export function FinalCta({ className = "", whiteOutline = false }: { className?: string; whiteOutline?: boolean }) {
  return (
    <section data-section="Final CTA" className={`px-5 pb-10 tab:px-8 desk:px-10 ${className}`}>
      <div className="relative mx-auto flex h-[398px] max-w-[1200px] justify-center overflow-clip rounded-[40px] bg-inverse tab:h-[466px] desk:h-[520px]">
        <Glow src="/assets/art/canvas-ellipse-1480.svg" className="top-[260px] h-[900px] w-[1480px]" />
        <Glow src="/assets/art/canvas-ellipse.webp" className="top-[70px] size-[1100px]" opacity={0.5} delay={0.08} />
        <Glow src="/assets/art/canvas-ellipse-2.webp" className="top-60 size-[760px]" opacity={0.7} delay={0.16} />

        <div className="absolute inset-x-0 top-14 flex flex-col items-center gap-6 px-6 text-center tab:top-[72px] tab:px-10 desk:top-[88px]">
          <Reveal
            y={0}
            delay={0.24}
            className="rounded-full bg-inverse-raised px-3 py-1.5 type-label-s text-white"
          >
            Start in under 5 minutes
          </Reveal>
          <Words as="h2" delay={0.32} className="type-display-xl-compact text-white">
            <span className="block">Your next best customer</span>
            <span className="block">
              is <em>already searching</em>.
            </span>
          </Words>
          <Reveal as="p" delay={0.4} className="max-w-[520px] type-body-l text-ink-inverse-muted">
            Join 4,000+ teams finding, scoring and closing better-fit accounts with {site.name}.
          </Reveal>
          <div className="flex gap-3 pt-2">
            <Reveal delay={0.4}>
              <ButtonLink href="/pricing" variant="lime" icon="arrow-up-right">
                Start free trial
              </ButtonLink>
            </Reveal>
            <Reveal delay={0.4} y={12}>
              <ButtonLink
                href="/contact"
                variant="ghost-inverse"
                className={whiteOutline ? "after:border-white!" : undefined}
              >
                Talk to sales
              </ButtonLink>
            </Reveal>
          </div>
        </div>

        <div aria-hidden className="hidden desk:block">
          <FloatCard className="top-[274px] left-6 h-[90px] w-[191px]" from={{ x: -90, rotate: 10 }} delay={0.35}>
            <div className="flex -rotate-[12.75deg] items-center gap-2.5 rounded-2xl bg-surface py-2.5 pr-3.5 pl-2.5 shadow-float">
              <span className="rounded-full bg-coral-soft p-1.5 text-coral">
                <Icon name="zap" size={14} />
              </span>
              <span className="whitespace-pre">
                <span className="block type-caption text-ink-soft">New signal</span>
                <span className="block type-label-s">Lumen Studio is hiring</span>
              </span>
            </div>
          </FloatCard>
          <FloatCard
            className="top-16 right-24 h-[55px] w-[215px]"
            from={{ x: 90, rotate: -10 }}
            delay={0.53}
            float={{ "--float-duration": "6.5s", "--float-delay": "2s" }}
          >
            <div className="flex rotate-4 items-center gap-2.5 rounded-2xl bg-violet px-4 py-3 text-white shadow-float">
              <Icon name="calendar" />
              <span className="type-label-s whitespace-pre">Meeting booked · Thu 10:30</span>
            </div>
          </FloatCard>
          <FloatCard
            className="top-[352px] right-6"
            from={{ x: 90, rotate: -10 }}
            delay={0.71}
            float={{ "--float-duration": "7.5s", "--float-delay": "1.8s" }}
          >
            <div className="flex items-center gap-2 rounded-full bg-surface py-2 pr-3.5 pl-2 type-label-s whitespace-pre shadow-float">
              <span className="rounded-full bg-lime px-2 py-[3px]">94</span>
              Northwind Capital
            </div>
          </FloatCard>
        </div>
      </div>
    </section>
  );
}

function Glow({
  src,
  className,
  opacity = 1,
  delay = 0,
}: {
  src: string;
  className: string;
  opacity?: number;
  delay?: number;
}) {
  return (
    <div aria-hidden className={`absolute left-1/2 shrink-0 -translate-x-1/2 ${className}`} style={{ opacity }}>
      <Reveal y={0} scale={1.04} duration={1.4} delay={delay} amount={0} className="size-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" className="size-full max-w-none" />
      </Reveal>
    </div>
  );
}

function FloatCard({
  className,
  from,
  delay,
  float,
  children,
}: {
  className: string;
  from: { x: number; rotate: number };
  delay: number;
  float?: Record<string, string>;
  children: React.ReactNode;
}) {
  return (
    <div data-float className={`float-card absolute ${className}`} style={float}>
      <Reveal {...pop} {...from} delay={delay} className="flex size-full items-center justify-center">
        {children}
      </Reveal>
    </div>
  );
}
