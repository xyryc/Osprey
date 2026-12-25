import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

const roles = [
  { title: "Senior Product Designer", department: "Design", location: "Remote · EU" },
  { title: "Staff Data Engineer", department: "Engineering", location: "Berlin or Remote" },
  { title: "Account Executive, Mid-Market", department: "Sales", location: "New York" },
  { title: "Developer Advocate", department: "Marketing", location: "Lisbon or Remote" },
];

export function Careers() {
  return (
    <section
      data-section="Careers"
      className="px-5 pt-4 pb-16 tab:px-8 tab:pb-20 desk:px-10 desk:pb-[120px]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-3 overflow-clip rounded-[36px] bg-inverse p-3 text-white desk:flex-row desk:items-start">
        <div className="flex flex-col items-start gap-7 py-10 pr-8 pl-6 tab:pl-8 desk:flex-1 desk:pl-10">
          <Reveal y={0} className="rounded-full bg-inverse-raised px-3 py-1.5 type-label-s">
            Careers
          </Reveal>
          <Words className="max-w-[560px] type-display-m">
            Help us build the tool{" "}
            <em className="tab:text-[48px] tab:tracking-[-0.01em]">we wished we had.</em>
          </Words>
          <Reveal y={0} delay={0.16} className="w-full">
            <ul>
              {roles.map(({ title, department, location }) => (
                <li
                  key={title}
                  className="relative flex flex-col gap-2 py-4 after:absolute after:inset-0 after:border-t after:border-line-inverse tab:flex-row tab:items-center tab:gap-4"
                >
                  <h3 className="type-heading-s tab:flex-1">{title}</h3>
                  <div className="flex items-center justify-between type-body-s text-ink-inverse-muted tab:gap-4">
                    <p className="flex gap-3 tab:gap-4">
                      <span>{department}</span>
                      <span>{location}</span>
                    </p>
                    <Icon name="arrow-up-right" className="text-lime" />
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal y={0} delay={0.24} className="flex">
            <ButtonLink href="/about" variant="lime" icon="arrow-up-right">
              See all 12 roles
            </ButtonLink>
          </Reveal>
        </div>
        <Reveal
          y={0}
          scale={1.04}
          duration={1.4}
          delay={0.32}
          className="h-[280px] w-full shrink-0 tab:h-[400px] desk:h-[560px] desk:w-[420px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/photos/photo.webp"
            alt="Person typing a message on a phone"
            width={420}
            height={560}
            loading="lazy"
            className="size-full rounded-[28px] object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}
