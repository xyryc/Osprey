import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Icon } from "@/components/ui/icon";
import { site } from "@/lib/site";

type Person = { name: string; role: string; photo: string };

const founders: Person[] = [
  { name: "Nadia Ito", role: "Co-founder & CEO", photo: "person-portrait-2" },
  { name: "Jonas Weber", role: "Co-founder & CTO", photo: "person-portrait-3" },
  { name: "Amara Osei", role: "Co-founder & CPO", photo: "person-portrait" },
  { name: "Lucía Vega", role: "VP Engineering", photo: "person-portrait-4" },
];

const leads: Person[] = [
  { name: "Hanna Berg", role: "Head of Design", photo: "person-portrait-5" },
  { name: "Kofi Mensah", role: "Head of Data", photo: "person-portrait-6" },
];

const grid = "grid grid-cols-2 items-start gap-3 tab:gap-4 desk:grid-cols-4";
const card =
  "col-span-2 flex h-[260px] flex-col justify-between rounded-3xl p-7 tab:col-span-1 tab:h-[400px]";

export function Team() {
  return (
    <section
      data-section="Team"
      className="overflow-clip bg-surface px-5 py-16 tab:px-8 tab:py-20 desk:px-10 desk:py-24"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <div className="flex flex-col desk:flex-row desk:items-end desk:justify-between">
          <Words delay={0} className="type-display-m">
            The people <em className="tab:text-[48px] tab:tracking-[-0.01em]">behind {site.name}</em>
          </Words>
          <Reveal as="p" delay={0.08} className="type-body-m text-ink-soft">
            Former sellers, data engineers and designers.
          </Reveal>
        </div>
        <ul className={grid}>
          {founders.map((person) => (
            <PersonCard key={person.name} delay={0.16} {...person} />
          ))}
        </ul>
        <ul className={grid}>
          {leads.map((person) => (
            <PersonCard key={person.name} delay={0.4} {...person} />
          ))}
          <Reveal as="li" delay={0.4} className={`bg-lime ${card}`}>
            <span className="w-max rounded-full bg-surface p-3">
              <PlusIcon />
            </span>
            <div className="flex flex-col gap-1.5">
              <h3 className="type-heading-l">Could be you</h3>
              <p className="type-body-m">12 open roles in sales, engineering and design.</p>
            </div>
          </Reveal>
          <Reveal as="li" delay={0.4} className={`bg-inverse text-white ${card}`}>
            <Icon name="map-pin" size={22} className="text-lime" />
            <div className="flex flex-col gap-2.5">
              <h3 className="type-heading-m">Berlin · New York · Lisbon</h3>
              <p className="max-w-[230px] type-body-s text-ink-inverse-muted">
                Hubs for in-person weeks. Everyone else works from wherever they do their best work.
              </p>
            </div>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}

function PersonCard({ name, role, photo, delay }: Person & { delay: number }) {
  return (
    <Reveal as="li" delay={delay} className="flex flex-col gap-3.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/assets/photos/${photo}.webp`}
        alt={`Portrait of ${name}`}
        width={288}
        height={340}
        loading="lazy"
        className="h-[210px] w-full rounded-3xl object-cover tab:h-[300px] desk:h-[340px]"
      />
      <div className="flex flex-col gap-0.5">
        <h3 className="type-heading-s">{name}</h3>
        <p className="type-body-s text-ink-soft">{role}</p>
      </div>
    </Reveal>
  );
}

function PlusIcon() {
  return (
    <svg
      aria-hidden
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      className="block"
    >
      <path d="M5 12h14M12 5v14" />
    </svg>
  );
}
