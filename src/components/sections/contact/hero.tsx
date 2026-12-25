import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Icon, type IconName } from "@/components/ui/icon";
import { Dot, Tag } from "@/components/ui/tag";
import { site } from "@/lib/site";
import { DemoForm } from "./demo-form";

const mailDomain = `${site.name.toLowerCase()}.io`;

type Channel = { name: string; detail: string; action: string; icon: IconName; iconClassName: string };

const channels: Channel[] = [
  {
    name: "Sales",
    detail: `sales@${mailDomain}`,
    action: "Email sales",
    icon: "mail",
    iconClassName: "bg-lime-soft text-lime-ink",
  },
  {
    name: "Support",
    detail: "Help center & live chat",
    action: "Get help",
    icon: "life",
    iconClassName: "bg-blue-soft text-blue",
  },
  {
    name: "Partnerships",
    detail: "Agencies & integrations",
    action: "Partner program",
    icon: "handshake",
    iconClassName: "bg-violet-soft text-violet",
  },
  {
    name: "Press",
    detail: `press@${mailDomain}`,
    action: "Media kit",
    icon: "mic",
    iconClassName: "bg-coral-soft text-coral",
  },
];

const specialists = [
  { name: "Nadia", photo: "/assets/photos/person-portrait-2.webp" },
  { name: "Jonas", photo: "/assets/photos/person-portrait-3.webp" },
];

const settle = { on: "load", y: 0, scale: 1.04, duration: 1.4 } as const;

export function Hero() {
  return (
    <section
      data-section="Hero"
      className="px-5 pt-10 pb-16 tab:px-8 tab:pt-12 tab:pb-20 desk:px-10 desk:pt-14 desk:pb-24"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 tab:gap-10 desk:flex-row desk:items-start desk:gap-16">
        <div className="flex min-w-0 flex-col gap-6 desk:flex-1">
          <Reveal on="load" delay={0.15} className="flex">
            <Tag className="relative hairline">Contact</Tag>
          </Reveal>
          <Words
            as="h1"
            on="load"
            delay={0.23}
            className="type-display-xl tab:max-desk:[&_em]:text-[88px] tab:max-desk:[&_em]:tracking-[-0.02em]"
          >
            <span className="block">Let’s talk</span>
            <em className="block">pipeline.</em>
          </Words>
          <Reveal as="p" on="load" delay={0.31} className="max-w-[480px] type-body-l text-ink-soft">
            Book a tailored demo, ask about pricing or get help from our team. We reply in under 2 hours on business
            days.
          </Reveal>

          <div className="flex items-center gap-3">
            <div className="flex">
              {specialists.map(({ name, photo }, i) => (
                <Reveal key={name} {...settle} delay={0.39 + i * 0.08}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo} alt={name} width={40} height={40} className="size-10 rounded-full object-cover" />
                </Reveal>
              ))}
            </div>
            <Reveal on="load" delay={0.55}>
              <p className="type-label-m">Nadia & Jonas</p>
              <p className="type-caption text-ink-soft">Product specialists · online now</p>
            </Reveal>
            <Reveal {...settle} delay={0.55}>
              <Dot color="#1F9D68" size={8} />
            </Reveal>
          </div>

          <Reveal on="load" delay={0.55} className="pt-4">
            <ul className="flex flex-col gap-2.5">
              {channels.map((channel) => (
                <li
                  key={channel.name}
                  className="flex items-center gap-3 rounded-[18px] bg-surface px-4 py-3.5 tab:gap-3.5"
                >
                  <span className={`rounded-xl p-2.5 ${channel.iconClassName}`}>
                    <Icon name={channel.icon} size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="type-heading-s">{channel.name}</h2>
                    <p className="type-body-s text-ink-soft">{channel.detail}</p>
                  </div>
                  <span className="flex items-center gap-1.5 type-label-s">
                    <span className="hidden tab:inline">{channel.action}</span>
                    <Icon name="arrow-up-right" size={14} />
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <DemoForm />
      </div>
    </section>
  );
}
