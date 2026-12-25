"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";

const button = "relative hairline block cursor-pointer rounded-full p-2.5 text-ink-soft";

export function ShareLinks({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const share = async () => {
    if (!navigator.share) return copy();
    // Rejects when the visitor dismisses the share sheet.
    await navigator.share({ title, url: location.href }).catch(() => {});
  };

  return (
    <div className="flex gap-2">
      <button type="button" aria-label="Copy link" onClick={copy} className={button}>
        <Reveal y={0} scale={1.04} duration={1.4}>
          <Icon name={copied ? "check" : "link"} />
        </Reveal>
      </button>
      <button
        type="button"
        aria-label="Share by email"
        onClick={() => {
          location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(location.href)}`;
        }}
        className={button}
      >
        <Reveal y={0} scale={1.04} duration={1.4} delay={0.08}>
          <Icon name="mail" />
        </Reveal>
      </button>
      <button type="button" aria-label="Share" onClick={share} className={button}>
        <Reveal y={0} scale={1.04} duration={1.4} delay={0.16}>
          <Icon name="share" />
        </Reveal>
      </button>
      <span role="status" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}
