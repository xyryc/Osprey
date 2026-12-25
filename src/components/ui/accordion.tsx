"use client";

import { useId, useState } from "react";

export type AccordionEntry = { question: string; answer: string };

/** Stack of question cards. Each one opens and closes on its own; all start closed. */
export function Accordion({ items, className = "" }: { items: readonly AccordionEntry[]; className?: string }) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      {items.map((item) => (
        <AccordionItem key={item.question} {...item} />
      ))}
    </div>
  );
}

function AccordionItem({ question, answer }: AccordionEntry) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="relative rounded-[20px] bg-surface px-6 py-5">
      <h3>
        {/* The button's ::after covers the whole card, so a click on the open answer closes it too. */}
        <button
          type="button"
          id={`${id}-question`}
          aria-expanded={open}
          aria-controls={`${id}-answer`}
          onClick={() => setOpen(!open)}
          className="flex w-full cursor-pointer items-center text-left type-heading-s outline-none after:absolute after:inset-0 after:rounded-[20px] after:outline-offset-2 focus-visible:after:outline-2"
        >
          <span className="flex-1">{question}</span>
          <span
            aria-hidden
            className={`relative size-[26px] shrink-0 rounded-full transition-colors duration-[400ms] ease-out-quint ${open ? "bg-ink" : "bg-subtle"}`}
          >
            <Bar open={open} className="top-3 left-1.5 h-0.5 w-3.5" />
            <Bar open={open} className={`top-1.5 left-3 h-3.5 w-0.5 ${open ? "rotate-90" : ""}`} />
          </span>
        </button>
      </h3>
      <div
        className={`grid transition-[grid-template-rows,visibility] duration-[400ms] ease-out-quint motion-reduce:transition-none ${open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
      >
        <div id={`${id}-answer`} role="region" aria-labelledby={`${id}-question`} className="overflow-hidden">
          <p className="pt-3 type-body-m text-ink-soft">{answer}</p>
        </div>
      </div>
    </div>
  );
}

function Bar({ open, className }: { open: boolean; className: string }) {
  return (
    <span
      className={`absolute rounded-xs transition-[rotate,background-color] duration-[400ms] ease-out-quint ${open ? "bg-surface" : "bg-ink"} ${className}`}
    />
  );
}
