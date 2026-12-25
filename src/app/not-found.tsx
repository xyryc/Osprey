import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `Page not found | ${site.name}` };

export default function NotFound() {
  return (
    <section className="flex flex-col items-center gap-6 px-5 py-32 text-center tab:px-8 desk:px-10 desk:py-40">
      <Reveal as="p" on="load" delay={0.15} className="type-mono-s text-ink-faint">
        404
      </Reveal>
      <Words as="h1" on="load" delay={0.23} className="type-display-l">
        This page <em>flew off</em>.
      </Words>
      <Reveal as="p" on="load" delay={0.31} className="max-w-[440px] type-body-l text-ink-soft">
        The link may be old, or the address may have a typo.
      </Reveal>
      <Reveal on="load" delay={0.39}>
        <ButtonLink href="/" icon="arrow-up-right">
          Back to the homepage
        </ButtonLink>
      </Reveal>
    </section>
  );
}
