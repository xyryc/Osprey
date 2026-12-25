import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";
import { site } from "@/lib/site";

/* Positions are percentages of a 560px square so the collage scales with its container. */
const photos = [
  {
    src: "/assets/photos/collage-photo.webp",
    alt: "Woman in a striped top sketching at a desk",
    box: "top-[7.143%] left-0 h-[64.286%]",
  },
  {
    src: "/assets/photos/person-portrait.webp",
    alt: "Smiling woman resting her cheek on her hand",
    box: "top-0 left-[51.786%] h-[53.571%]",
  },
  {
    src: "/assets/photos/collage-photo-2.webp",
    alt: "Woman checking her phone on a train platform",
    box: "top-[58.929%] left-[51.786%] h-[35.714%]",
  },
];

export function Hero() {
  return (
    <section data-section="Hero" className="px-5 py-10 tab:px-8 tab:py-12 desk:px-10 desk:pt-14 desk:pb-20">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 tab:gap-10 desk:flex-row desk:items-center desk:gap-12">
        <div className="flex flex-col items-start gap-6 desk:flex-1">
          <Reveal on="load" delay={0.15} className="flex">
            <Tag className="relative hairline">About us</Tag>
          </Reveal>
          <Words
            as="h1"
            on="load"
            delay={0.23}
            className="type-display-xl-compact desk:text-[64px] desk:leading-[68.032px] desk:tracking-[-0.015em]"
          >
            We give sellers their time back — <em>for people,</em> not spreadsheets.
          </Words>
          <Reveal as="p" on="load" delay={0.31} className="type-body-l text-ink-soft desk:max-w-[540px]">
            {site.name} started in 2021 when three former SDR leaders got tired of spending half the week on
            research. Today 84 of us across 19 countries build the intelligence layer for modern revenue teams.
          </Reveal>
        </div>

        <Reveal
          on="load"
          delay={0.39}
          className="relative aspect-square w-full max-w-[560px] shrink-0 tab:-left-[27px] tab:mx-auto desk:left-0 desk:mx-0 desk:w-[560px]"
        >
          {photos.map(({ src, alt, box }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt={alt}
              width={260}
              height={360}
              className={`absolute w-[46.429%] rounded-[18px] object-cover tab:rounded-[28px] ${box}`}
            />
          ))}
          <div className="absolute top-[76.786%] left-[4.286%]">
            <p className="flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-2 type-label-s whitespace-pre shadow-float zoom-[0.625] tab:zoom-[1]">
              <Icon name="globe" size={14} />
              Remote-first · 19 countries
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
