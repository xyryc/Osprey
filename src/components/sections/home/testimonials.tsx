import Link from "next/link";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { wordmarkFonts } from "@/components/ui/customer-logos";
import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";
import { site } from "@/lib/site";
import { Initials, type InitialsTone } from "./initials";

type Quote = { text: string; name: string; role: string; initials: string; tone: InitialsTone };

const quotes: Quote[] = [
  {
    text: "Setup took an afternoon. The CRM sync just works, and the scoring is scarily accurate.",
    name: "Marcus Webb",
    role: "RevOps Lead, Meridian Health",
    initials: "MW",
    tone: "blue",
  },
  {
    text: "We replaced three data vendors and a dialer. Our reps finally trust the data they’re working from.",
    name: "Elena Rossi",
    role: "Sales Director, Oakridge Freight",
    initials: "ER",
    tone: "coral",
  },
  {
    text: "Copilot writes the first line of every email. Reply rates went from 4% to 11% in six weeks.",
    name: "Tom Akers",
    role: "Founder, Parallel AI",
    initials: "TA",
    tone: "emerald",
  },
];

export function Testimonials() {
  return (
    <section
      data-section="Testimonials"
      className="overflow-clip bg-surface px-5 py-16 tab:px-8 tab:py-20 desk:px-10 desk:py-[120px]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 tab:gap-10 desk:gap-14">
        <div className="flex flex-col items-center gap-[18px] text-center">
          <Reveal>
            <Link
              href="/customers"
              className="flex rounded-full transition-[translate] duration-[350ms] ease-out-quint hover:-translate-y-0.5"
            >
              <Tag className="relative hairline">Customer stories</Tag>
            </Link>
          </Reveal>
          <Words className="type-display-xl-compact">
            <span className="block">Loved by teams who</span>
            <span className="block">
              <em>live in their pipeline</em>.
            </span>
          </Words>
        </div>

        <Reveal delay={0.16} className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 desk:flex-row">
            <FeaturedStory />
            <StatStory />
          </div>
          <div className="flex flex-col gap-4 tab:flex-row tab:flex-wrap desk:flex-nowrap">
            {quotes.map((quote) => (
              <QuoteCard key={quote.name} {...quote} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FeaturedStory() {
  return (
    <figure className="flex flex-col gap-2 overflow-clip rounded-[28px] bg-subtle p-2 desk:h-[460px] desk:flex-1 desk:flex-row">
      <div className="flex flex-col gap-6 pt-7 pr-6 pb-6 pl-7 desk:flex-1 desk:justify-between desk:gap-0">
        <span aria-hidden className="font-serif text-[64px] leading-8 tracking-[-0.015em] text-violet">
          “
        </span>
        <blockquote className="max-w-[400px] type-quote-l">
          We cut account research by 70% and booked more meetings in Q1 than in the whole of last year.{" "}
          {site.name} is the first tool my reps open every morning.
        </blockquote>
        <figcaption className="flex items-center gap-3">
          <Initials tone="amber" size={44}>
            DK
          </Initials>
          <span className="flex flex-col gap-0.5">
            <span className="type-label-m">Daniel Kim</span>
            <span className="type-body-s text-ink-soft">VP of Sales, Northwind Capital</span>
          </span>
        </figcaption>
      </div>

      <div className="relative h-[444px] shrink-0 overflow-clip rounded-[22px] bg-violet desk:w-80">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/art/canvas-ellipse-340.svg"
          alt=""
          width={340}
          height={340}
          loading="lazy"
          className="absolute -top-[60px] left-[120px] max-w-none"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/art/canvas-ellipse-220.svg"
          alt=""
          width={220}
          height={220}
          loading="lazy"
          className="absolute top-60 -left-20 max-w-none"
        />
        <p className={`absolute top-7 left-7 text-[30px] leading-9 text-white ${wordmarkFonts.fraunces}`}>
          Northwind
        </p>
        <div className="absolute top-[264px] left-10 flex w-[220px] flex-col gap-1 rounded-[18px] bg-surface p-4 shadow-float">
          <p className="type-caption text-ink-soft">Meetings booked</p>
          <p className="flex items-center gap-2">
            <span className="type-metric-m">+212%</span>
            <span className="rounded-full bg-lime-soft py-1 pr-2.5 pl-2 type-label-s">Q1</span>
          </p>
        </div>
        <p className="absolute top-[352px] left-[120px] rounded-full bg-lime px-3.5 py-2 type-label-s whitespace-pre shadow-float">
          −70% research time
        </p>
      </div>
    </figure>
  );
}

function StatStory() {
  return (
    <figure className="flex flex-col gap-6 overflow-clip rounded-[28px] bg-amber p-8 desk:h-[460px] desk:w-[400px] desk:shrink-0 desk:justify-between desk:gap-0">
      <div className="flex flex-col gap-1.5">
        <p className="type-metric-xl">
          <CountUp value="$2.1M" />
        </p>
        <p className="max-w-[300px] type-body-m">
          new pipeline sourced by a 4-person team in their first 90 days.
        </p>
      </div>
      <div className="flex flex-col gap-4">
        <blockquote className="max-w-80 type-heading-m">
          “Signals told us who was in-market before our competitors even knew.”
        </blockquote>
        <Person name="Priya Lal" role="Head of Growth, Halcyon Labs" initials="PL" tone="white" />
      </div>
    </figure>
  );
}

function QuoteCard({ text, ...person }: Quote) {
  return (
    <figure className="flex flex-col gap-6 overflow-clip rounded-3xl bg-subtle p-7 tab:w-[344px] desk:w-auto desk:flex-1 desk:justify-between desk:gap-0">
      <div className="flex flex-col gap-3.5">
        <div role="img" aria-label="5 out of 5 stars" className="flex gap-0.5">
          {Array.from({ length: 5 }, (_, i) => (
            <Icon key={i} name="star" size={14} />
          ))}
        </div>
        <blockquote className="type-body-l">{text}</blockquote>
      </div>
      <Person {...person} roleClass="text-ink-soft" />
    </figure>
  );
}

function Person({
  name,
  role,
  initials,
  tone,
  roleClass = "",
}: Omit<Quote, "text"> & { roleClass?: string }) {
  return (
    <figcaption className="flex items-center gap-2.5">
      <Initials tone={tone}>{initials}</Initials>
      <span className="flex flex-col">
        <span className="type-label-s">{name}</span>
        <span className={`type-caption ${roleClass}`}>{role}</span>
      </span>
    </figcaption>
  );
}
