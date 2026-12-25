"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

/** Lime sign-up banner. `delay` shifts the whole entrance, in seconds. */
export function Newsletter({ delay = 0 }: { delay?: number }) {
  const [done, setDone] = useState(false);

  return (
    <div className="flex flex-col items-start gap-8 rounded-[32px] bg-lime px-6 py-10 tab:gap-10 tab:px-8 desk:flex-row desk:items-center desk:px-12">
      <div className="shrink-0 rounded-[18px] bg-surface p-4">
        <Reveal y={0} scale={1.04} duration={1.4} delay={delay}>
          <Icon name="mail" size={28} />
        </Reveal>
      </div>
      <div className="flex w-full flex-col items-start gap-1.5 desk:flex-1">
        <Words as="h2" delay={delay + 0.08} className="type-display-m whitespace-nowrap">
          One tactic, <em className="tab:text-[48px] tab:tracking-[-0.01em]">every Tuesday.</em>
        </Words>
        <Reveal as="p" y={0} delay={delay + 0.16} className="type-body-m">
          Join 38,000 sellers reading The Pipeline Letter. No fluff, unsubscribe anytime.
        </Reveal>
      </div>
      <Reveal
        as="form"
        y={0}
        delay={delay + 0.24}
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
        }}
        className="flex w-full items-center gap-2 rounded-full bg-surface py-1.5 pr-1.5 pl-[18px] tab:w-[400px] tab:shrink-0"
      >
        <input
          type="email"
          name="email"
          required
          aria-label="Email address"
          placeholder="you@company.com"
          className="h-6 min-w-0 flex-1 bg-transparent type-body-m outline-none placeholder:text-ink-faint"
        />
        <Button type="submit" size="sm">
          {done ? "Thank you" : "Subscribe"}
        </Button>
      </Reveal>
    </div>
  );
}
