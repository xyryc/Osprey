import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Icon, type IconName } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";

const assurances: { icon: IconName; title: string; text: string; delay: number }[] = [
  {
    icon: "shield",
    title: "SOC 2 Type II",
    text: "Audited annually by an independent firm.",
    delay: 0.24,
  },
  {
    icon: "globe",
    title: "GDPR & CCPA",
    text: "Data processing agreements and EU residency.",
    delay: 0.32,
  },
  {
    icon: "key",
    title: "SSO & SCIM",
    text: "Okta-style SAML, provisioning and role controls.",
    delay: 0.4,
  },
  {
    icon: "lock",
    title: "Encryption",
    text: "AES-256 at rest and TLS 1.3 in transit.",
    delay: 0.4,
  },
];

export function Security() {
  return (
    <section data-section="Security" className="px-5 py-16 tab:px-8 tab:py-20 desk:px-10 desk:py-[120px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 tab:gap-10 desk:gap-12">
        <div className="desk:flex desk:items-end desk:justify-between">
          <div className="flex max-w-[560px] flex-col items-start gap-[18px]">
            <Reveal className="flex">
              <Tag className="relative hairline">Security &amp; compliance</Tag>
            </Reveal>
            <Words as="h2" className="w-full type-display-m">
              Enterprise-grade{" "}
              <em className="tab:text-[48px] tab:tracking-[-0.01em]">from day one.</em>
            </Words>
          </div>
          <Reveal as="p" delay={0.16} className="type-body-l text-ink-soft desk:w-[380px]">
            We never sell your data. Customer data is isolated, encrypted and auditable.
          </Reveal>
        </div>

        <Reveal delay={0.24}>
          <ul className="grid items-start gap-4 tab:grid-cols-[repeat(2,344px)] desk:grid-cols-4">
            {assurances.map(({ icon, title, text, delay }) => (
              <Reveal
                as="li"
                key={title}
                delay={delay}
                className="flex flex-col items-start gap-7 rounded-3xl bg-surface p-6"
              >
                <span className="rounded-[14px] bg-subtle p-3">
                  <Icon name={icon} size={20} />
                </span>
                <div>
                  <h3 className="type-heading-s">{title}</h3>
                  <p className="mt-1.5 type-body-s text-ink-soft">{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
