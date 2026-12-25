import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Icon } from "@/components/ui/icon";

const offices = [
  {
    city: "Berlin",
    address: "Torstraße 140, 10119 Berlin",
    time: "HQ · 23:20 local",
    className: "bg-inverse text-white",
    iconClassName: "text-lime",
    mutedClassName: "text-ink-inverse-muted",
    delay: 0.08,
    cityDelay: 0.16,
  },
  {
    city: "New York",
    address: "85 Broad St, New York, NY 10004",
    time: "17:20 local",
    className: "bg-lime",
    mutedClassName: "text-ink-soft",
    delay: 0.32,
    cityDelay: 0.4,
  },
  {
    city: "Lisbon",
    address: "Rua do Alecrim 26, 1200-018 Lisboa",
    time: "22:20 local",
    className: "bg-surface",
    mutedClassName: "text-ink-soft",
    delay: 0.4,
    cityDelay: 0.4,
  },
];

export function Offices() {
  return (
    <section
      data-section="Offices"
      className="px-5 pt-16 pb-10 tab:px-8 tab:pt-20 tab:pb-12 desk:px-10 desk:pt-24 desk:pb-16"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8">
        <Words
          delay={0}
          className="type-display-m tab:max-desk:[&_em]:text-[48px] tab:max-desk:[&_em]:tracking-[-0.01em]"
        >
          Come say <em>hello</em>
        </Words>
        <Reveal delay={0.08} className="flex flex-col gap-4 tab:flex-row tab:flex-wrap desk:flex-nowrap">
          {offices.map((office) => (
            <Reveal
              key={office.city}
              as="article"
              y={0}
              delay={office.delay}
              className={`flex w-full flex-col gap-8 rounded-[28px] p-7 tab:w-[344px] tab:gap-10 desk:w-auto desk:flex-1 desk:gap-14 ${office.className}`}
            >
              <div className="flex items-center justify-between">
                <Icon name="map-pin" size={20} className={office.iconClassName} />
                <p className={`type-caption ${office.mutedClassName}`}>{office.time}</p>
              </div>
              <div className="flex flex-col gap-1.5">
                <Words as="h3" delay={office.cityDelay} className="type-display-m">
                  {office.city}
                </Words>
                <p className={`type-body-s ${office.mutedClassName}`}>{office.address}</p>
              </div>
            </Reveal>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
