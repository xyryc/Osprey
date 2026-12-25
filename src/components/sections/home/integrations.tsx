import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { ButtonLink } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo";
import { Tag } from "@/components/ui/tag";
import { site } from "@/lib/site";

const benefits = [
  "Bi-directional CRM sync every 5 minutes",
  "Native sequences for email, phone and social",
  "Open API and webhooks for everything else",
];

const rings = [
  { src: "/assets/art/integration-orbit-ellipse.webp", size: 460 },
  { src: "/assets/art/integration-orbit-ellipse-2.webp", size: 300 },
  { src: "/assets/art/integration-orbit-ellipse-168.svg", size: 168 },
];

/** `x` is the left edge measured from the centre of the orbit, `y` from its top (`phoneY` where phones differ). */
const apps: { name: string; icon: IconName; tile: string; x: number; y: number; phoneY?: number }[] = [
  { name: "CRM", icon: "users", tile: "bg-violet-soft text-violet", x: -106, y: 110 },
  { name: "Email", icon: "mail", tile: "bg-coral-soft text-coral", x: 119, y: 240 },
  { name: "Calendar", icon: "calendar", tile: "bg-blue-soft text-blue", x: -110, y: 370 },
  { name: "Chat", icon: "message", tile: "bg-emerald-soft text-emerald", x: 168, y: 125 },
  { name: "Dialer", icon: "phone", tile: "bg-amber-soft text-ink", x: 27, y: 460, phoneY: 417 },
  { name: "Warehouse", icon: "database", tile: "bg-lime-soft text-lime-ink", x: -240, y: 125 },
  { name: "Automation", icon: "zap", tile: "bg-coral-soft text-coral", x: 158, y: 355 },
  { name: "Sheets", icon: "table", tile: "bg-emerald-soft text-emerald", x: -230, y: 355 },
  { name: "Webhooks", icon: "link", tile: "bg-subtle text-ink", x: -38, y: 10, phoneY: 23 },
];

export function Integrations() {
  return (
    <section
      data-section="Integrations &amp; partners"
      className="overflow-x-clip px-5 py-16 tab:px-8 tab:py-20 desk:px-10 desk:py-[120px]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6">
        <div className="flex flex-col gap-8 tab:gap-10 desk:flex-row desk:items-center">
          <div className="flex flex-col items-start gap-5 tab:max-w-[440px] desk:w-[440px] desk:shrink-0">
            <Reveal className="flex">
              <Tag className="relative hairline">Integrations</Tag>
            </Reveal>
            <Words className="type-display-m tab:[&_em]:text-[48px] tab:[&_em]:tracking-[-0.01em]">
              Plays nicely with the stack you <em>already have</em>.
            </Words>
            <Reveal as="p" delay={0.16} className="max-w-[420px] type-body-l text-ink-soft">
              Two-way sync with your CRM, inbox, calendar and data warehouse. Set it up in minutes — no engineers, no
              CSV exports.
            </Reveal>
            <Reveal delay={0.24}>
              <ul className="flex flex-col gap-2.5">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2.5 type-body-m">
                    <span className="shrink-0 rounded-full bg-lime p-[3px]">
                      <Icon name="check" size={12} stroke={1.5} />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.32} className="flex pt-2">
              <ButtonLink
                href="/product"
                variant="white"
                icon="arrow-up-right"
                className="relative hairline after:border-line-strong"
              >
                Browse 80+ integrations
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal delay={0.4} className="min-w-0 desk:flex-1">
            <Orbit />
          </Reveal>
        </div>
        <PartnerProgram />
      </div>
    </section>
  );
}

function Orbit() {
  return (
    <div className="relative h-[560px] zoom-[0.6] tab:w-[720px] tab:zoom-[0.978] desk:w-auto desk:zoom-[1]">
      {rings.map(({ src, size }) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt=""
          width={size}
          height={size}
          loading="lazy"
          className="absolute top-1/2 left-1/2 max-w-none -translate-1/2"
        />
      ))}
      <LogoMark size={68} className="absolute top-1/2 left-1/2 -translate-1/2" />
      <ul>
        {apps.map(({ name, icon, tile, x, y, phoneY = y }) => (
          <li
            key={name}
            className="absolute top-(--phone-y) flex flex-col items-center gap-1.5 rounded-[18px] bg-surface px-3 pt-3 pb-2.5 shadow-float tab:top-(--y)"
            style={{ left: `calc(50% + ${x}px)`, "--y": `${y}px`, "--phone-y": `${phoneY}px` } as CSSProperties}
          >
            <span className={`rounded-xl p-[9px] ${tile}`}>
              <Icon name={icon} size={20} />
            </span>
            <span className="type-caption text-ink-soft">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PartnerProgram() {
  return (
    <Reveal
      delay={0.4}
      className="relative hairline flex flex-col items-start gap-6 rounded-[28px] bg-surface px-8 py-7 desk:flex-row desk:items-center"
    >
      <div className="rounded-2xl bg-lime p-3.5">
        <Reveal delay={0.4} duration={1.4} y={0} scale={1.04}>
          <Icon name="handshake" size={24} />
        </Reveal>
      </div>
      <Reveal delay={0.4} y={0} className="flex flex-col gap-1 desk:flex-1">
        <h3 className="type-heading-m">Agency or consultant? Join the {site.name} Partner Program.</h3>
        <p className="type-body-m text-ink-soft">
          Earn 20% recurring revenue share, get a sandbox workspace and co-marketing support.
        </p>
      </Reveal>
      <div className="flex w-full flex-col gap-2 tab:w-auto tab:flex-row">
        <ButtonLink href="/about" variant="ghost" lift className="max-tab:w-full">
          <Reveal as="span" delay={0.4} className="inline-block">
            Learn more
          </Reveal>
        </ButtonLink>
        <Reveal delay={0.4} y={0}>
          <ButtonLink href="/contact" icon="arrow-up-right" className="max-tab:w-full max-tab:justify-between">
            Become a partner
          </ButtonLink>
        </Reveal>
      </div>
    </Reveal>
  );
}
