"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";

export function Header({ search, onSearch }: { search: string; onSearch: (value: string) => void }) {
  return (
    <section data-section="Header" className="px-5 pt-10 pb-12 tab:px-8 tab:pt-12 desk:px-10 desk:pt-16">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start desk:flex-row desk:items-end desk:justify-between">
        <div className="flex max-w-[460px] flex-col items-start gap-[18px]">
          <Tag className="relative hairline">Blog</Tag>
          <Words as="h1" on="load" delay={0.23} className="type-display-xl whitespace-nowrap">
            The <em>Pipeline</em>
          </Words>
          <Reveal as="p" on="load" delay={0.31} className="type-body-l text-ink-soft">
            Field notes, playbooks and research for people who sell for a living.
          </Reveal>
        </div>
        <Reveal on="load" delay={0.39} className="w-full tab:w-[360px]">
          <SearchField value={search} onChange={onSearch} />
        </Reveal>
      </div>
    </section>
  );
}

/** Press "/" anywhere to focus, Escape to clear. */
function SearchField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (e.key !== "/" || target.closest("input, textarea, select, [contenteditable=true]")) return;
      e.preventDefault();
      input.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <label className="relative hairline flex cursor-text items-center gap-2.5 rounded-full bg-surface px-4 py-3">
      <Icon name="search" className="text-ink-faint" />
      <input
        ref={input}
        type="search"
        aria-label="Search articles"
        aria-keyshortcuts="/"
        placeholder="Search articles…"
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key !== "Escape") return;
          onChange("");
          e.currentTarget.blur();
        }}
        className="h-3.5 min-w-0 flex-1 bg-transparent text-[12px]/[14px] outline-none placeholder:text-ink-faint [&::-webkit-search-cancel-button]:hidden"
      />
      <kbd className="rounded-md bg-muted px-1.5 py-0.5 type-caption text-ink-soft">/</kbd>
    </label>
  );
}
