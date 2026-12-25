import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Icon } from "@/components/ui/icon";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  photo: string;
  tone?: "amber" | "lime";
  /** Set in the large serif style. */
  featured?: boolean;
};

const columns: Testimonial[][] = [
  [
    {
      quote: "Setup took an afternoon. The CRM sync just works, and the scoring is scarily accurate.",
      name: "Marcus Webb",
      role: "RevOps Lead, Meridian",
      photo: "person-portrait-3",
    },
    {
      quote: "We replaced three data vendors and a dialer. Our reps finally trust the data.",
      name: "Elena Rossi",
      role: "Sales Director, Oakridge",
      photo: "person-portrait-5",
    },
  ],
  [
    {
      quote:
        "Signals told us who was in-market before our competitors even knew. That head start is our whole strategy now.",
      name: "Priya Lal",
      role: "Head of Growth, Halcyon Labs",
      photo: "person-portrait",
      tone: "amber",
      featured: true,
    },
    {
      quote: "The visitor ID add-on paid for the entire plan in the first month.",
      name: "Sam Ortiz",
      role: "Founder, Lumen Studio",
      photo: "person-portrait-6",
    },
  ],
  [
    {
      quote: "Copilot writes the first line of every email. Reply rates went from 4% to 11% in six weeks.",
      name: "Tom Akers",
      role: "Founder, Parallel AI",
      photo: "person-portrait-4",
    },
    {
      quote: "Our SDRs ramp in half the time because every account comes with context.",
      name: "Nadia Ito",
      role: "VP Sales, Kinetic",
      photo: "person-portrait-2",
      tone: "lime",
    },
  ],
];

const tones = { amber: "bg-amber", lime: "bg-lime" };

export function TestimonialWall() {
  return (
    <section
      data-section="Testimonial wall"
      className="px-5 py-16 tab:px-8 tab:py-20 desk:px-10 desk:py-24"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <Words delay={0} className="type-display-m">
          In <em className="tab:text-[48px] tab:tracking-[-0.01em]">their words</em>
        </Words>
        <div className="flex flex-col gap-4 tab:flex-row tab:flex-wrap tab:items-start desk:flex-nowrap">
          {columns.map((column, i) => (
            <Reveal
              key={i}
              delay={0.08 * (i + 1)}
              className="flex flex-col gap-4 tab:w-[344px] desk:w-auto desk:flex-1"
            >
              {column.map((testimonial) => (
                <Quote key={testimonial.name} {...testimonial} />
              ))}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Quote({ quote, name, role, photo, tone, featured }: Testimonial) {
  return (
    <figure className={`flex flex-col gap-6 rounded-3xl p-7 ${tone ? tones[tone] : "bg-surface"}`}>
      <div role="img" aria-label="5 out of 5 stars" className="flex gap-0.5">
        {Array.from({ length: 5 }, (_, i) => (
          <Icon key={i} name="star" size={14} stroke={0} />
        ))}
      </div>
      <blockquote className={featured ? "type-quote-l" : "type-body-l"}>{quote}</blockquote>
      <figcaption className="flex items-center gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/assets/photos/${photo}.webp`}
          alt=""
          width={40}
          height={40}
          loading="lazy"
          className="size-10 rounded-full object-cover"
        />
        <span>
          <span className="block type-label-s">{name}</span>
          <span className={`block type-caption ${tone ? "" : "text-ink-soft"}`}>{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
