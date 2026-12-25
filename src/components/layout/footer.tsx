"use client";

import Link from "next/link";
import { useState } from "react";
import { footerColumns, site } from "@/lib/site";
import { Reveal } from "@/components/motion/reveal";
import { scrollToY } from "@/components/motion/site-motion";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { Dot } from "@/components/ui/tag";

export function Footer() {
  return (
    <footer data-section="Footer" className="bg-canvas px-5 pt-14 tab:px-8 tab:pt-16 desk:px-10 desk:pt-20">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 desk:gap-14">
        <div className="flex flex-col gap-10 desk:flex-row desk:gap-12">
          <Reveal className="flex flex-col items-start gap-5 desk:w-[380px]">
            <Logo />
            <p className="w-full max-w-80 type-body-m text-ink-soft">{site.tagline}</p>
            <Newsletter />
          </Reveal>

          <div className="flex flex-wrap gap-x-4 gap-y-8 tab:flex-nowrap desk:flex-1 desk:gap-x-12">
            {footerColumns.map(({ title, href, links }, i) => (
              <Reveal
                key={title}
                delay={0.08 * (i + 1)}
                className="flex w-[calc(50%-8px)] flex-col items-start gap-3 tab:w-auto tab:flex-1"
              >
                <p className="type-mono-s text-ink-faint uppercase">
                  {href ? (
                    <Link href={href} className="link-fade">
                      {title}
                    </Link>
                  ) : (
                    title
                  )}
                </p>
                {links.map(({ label, href: to, badge }) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <Link href={to} className="link-fade type-body-s text-ink-soft">
                      {label}
                    </Link>
                    {badge && (
                      <span className="rounded-full bg-lime-soft py-1 pr-2.5 pl-2 type-label-s">{badge}</span>
                    )}
                  </div>
                ))}
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.4}>
          <div className="relative hairline flex flex-col gap-6 pt-6 pb-5 after:border-0 after:border-t tab:flex-row tab:items-center tab:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 type-body-s text-ink-soft tab:gap-x-6">
              {["Privacy", "Terms", "Security"].map((label) => (
                <Link key={label} href="/contact" className="link-fade">
                  {label}
                </Link>
              ))}
              <span className="flex items-center gap-1.5">
                <Dot color="#1F9D68" size={7} />
                All systems operational
              </span>
            </div>
            <div aria-hidden className="flex gap-2 text-ink-soft">
              {(["globe", "mail", "video", "rss"] as const).map((icon) => (
                <span key={icon} className="relative hairline rounded-full bg-surface p-[9px]">
                  <Icon name={icon} />
                </span>
              ))}
            </div>
          </div>
          <div className="relative hairline flex items-center justify-between pt-5 pb-9 after:border-0 after:border-t">
            <p className="type-body-s text-ink-faint">© 2026 {site.company}. All rights reserved.</p>
            <button
              type="button"
              onClick={() => scrollToY(0, 1.6)}
              className="flex cursor-pointer items-center gap-2.5 type-label-s"
            >
              Back to top
              <span className="rounded-full bg-ink p-2 text-white">
                <Icon name="arrow-up" size={14} stroke={2.2} />
              </span>
            </button>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}

function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <div className="flex flex-col gap-2.5 self-stretch pt-3">
      <p className="type-label-s">The Pipeline Letter — one tactic every Tuesday</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
        }}
        className="relative hairline flex items-center gap-2 overflow-clip rounded-full bg-surface py-[5px] pr-[5px] pl-4"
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
      </form>
    </div>
  );
}
