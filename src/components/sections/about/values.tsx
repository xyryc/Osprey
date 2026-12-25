import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Icon, type IconName } from "@/components/ui/icon";

type Value = { icon: IconName; title: string; text: string; card: string; badge: string };

const onDark = "bg-[rgba(255,255,255,0.14)]";
const onLight = "bg-subtle";

const values: Value[] = [
  {
    icon: "target",
    title: "Signal over noise",
    text: "Every feature has to help a rep decide who to talk to next. If it doesn’t, we cut it.",
    card: "bg-inverse text-white",
    badge: onDark,
  },
  {
    icon: "shield",
    title: "Earn trust with data",
    text: "We publish our accuracy numbers and never sell customer data.",
    card: "bg-violet text-white",
    badge: onDark,
  },
  {
    icon: "zap",
    title: "Ship every week",
    text: "Small, frequent releases. 214 shipped last year.",
    card: "bg-surface",
    badge: onLight,
  },
  {
    icon: "users",
    title: "Sellers first",
    text: "Every engineer joins sales calls in their first month.",
    card: "bg-amber",
    badge: onLight,
  },
];

export function Values() {
  return (
    <section data-section="Values" className="px-5 py-16 tab:px-8 tab:py-20 desk:px-10 desk:py-24">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <Words delay={0} className="type-display-m">
          What we <em className="tab:text-[48px] tab:tracking-[-0.01em]">believe</em>
        </Words>
        <ul className="grid items-start gap-4 tab:grid-cols-[repeat(2,344px)] desk:grid-cols-[1.768fr_repeat(3,1fr)]">
          {values.map(({ icon, title, text, card, badge }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={0.08 * (i + 1)}
              className={`flex flex-col gap-6 rounded-[28px] p-7 desk:h-[360px] desk:justify-between ${card}`}
            >
              <span className={`w-max rounded-[14px] p-3 ${badge}`}>
                <Icon name={icon} size={20} />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className={i === 0 ? "type-heading-l" : "type-heading-m"}>{title}</h3>
                <p className="type-body-m opacity-75">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
