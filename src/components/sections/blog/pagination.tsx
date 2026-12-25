"use client";

import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";

export function Pagination({
  page,
  pages,
  onPage,
}: {
  page: number;
  pages: number;
  onPage: (page: number) => void;
}) {
  return (
    <section data-section="Pagination" className="px-5 pt-10 pb-16 tab:px-8 tab:pb-20 desk:px-10 desk:pb-[120px]">
      <nav aria-label="Article pages" className="mx-auto flex max-w-[1200px] items-center justify-between">
        <Reveal>
          <Step disabled={page <= 1} onClick={() => onPage(page - 1)}>
            <Icon name="arrow-left" size={14} />
            Previous
          </Step>
        </Reveal>
        <ul className="flex flex-col gap-x-1 gap-y-3 tab:flex-row">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <Reveal as="li" key={n} y={n === 1 ? 0 : 32} delay={n * 0.08}>
              <button
                type="button"
                aria-label={`Page ${n}`}
                aria-current={n === page ? "page" : undefined}
                onClick={() => onPage(n)}
                className={`flex size-10 cursor-pointer items-center justify-center rounded-full type-label-s transition-colors duration-[250ms] ease-[ease] ${
                  n === page ? "bg-ink text-white" : "text-ink-soft"
                }`}
              >
                {n}
              </button>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={0.4}>
          <Step disabled={page >= pages} onClick={() => onPage(page + 1)}>
            Next
            <Icon name="arrow-right" size={14} />
          </Step>
        </Reveal>
      </nav>
    </section>
  );
}

function Step({
  disabled,
  onClick,
  children,
}: {
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="relative hairline flex cursor-pointer items-center gap-2 rounded-full bg-surface px-4 py-2.5 type-label-s whitespace-nowrap transition-colors duration-[250ms] ease-[ease] disabled:cursor-default disabled:text-ink-faint"
    >
      {children}
    </button>
  );
}
