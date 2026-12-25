"use client";

import { SelectMenu } from "@/components/blog/select-menu";
import { Reveal } from "@/components/motion/reveal";

export const categories = ["All posts", "Playbooks", "Research", "Product", "Customer stories", "Opinion"] as const;
export const sorts = ["Newest", "Oldest", "A–Z"] as const;
export type CategoryFilter = (typeof categories)[number];
export type Sort = (typeof sorts)[number];

type Props = {
  category: CategoryFilter;
  onCategory: (value: CategoryFilter) => void;
  sort: Sort;
  onSort: (value: Sort) => void;
};

export function Filters({ category, onCategory, sort, onSort }: Props) {
  return (
    <section data-section="Filters" className="px-5 pb-6 tab:px-8 desk:px-10">
      <div className="mx-auto flex min-h-14 max-w-[1200px] items-start justify-between tab:min-h-10 tab:items-center">
        <Reveal y={0} className="relative z-10 tab:hidden">
          <div className="relative hairline rounded-full bg-surface p-1">
            <SelectMenu
              label="Category"
              options={categories}
              value={category}
              onChange={onCategory}
              align="left"
              iconStroke={2}
              className="gap-2 rounded-full bg-ink px-4 py-2 text-white"
            >
              {category}
            </SelectMenu>
          </div>
        </Reveal>

        <Reveal
          y={0}
          role="group"
          aria-label="Category"
          className="relative hairline hidden gap-1 rounded-full bg-surface p-1 tab:flex"
        >
          {categories.map((name, i) => (
            <Reveal key={name} y={0} delay={i * 0.08}>
              <button
                type="button"
                aria-pressed={name === category}
                onClick={() => onCategory(name)}
                className={`cursor-pointer rounded-full px-4 py-2 type-label-s whitespace-nowrap transition-colors duration-[250ms] ease-[ease] ${
                  name === category ? "bg-ink text-white" : "text-ink-soft"
                }`}
              >
                {name}
              </button>
            </Reveal>
          ))}
        </Reveal>

        <Reveal delay={0.08} className="relative z-10 flex h-12 items-center tab:h-auto">
          <SelectMenu
            label="Sort by"
            options={sorts}
            value={sort}
            onChange={onSort}
            className="gap-1.5 text-ink-soft"
          >
            {`Sort: ${sort}`}
          </SelectMenu>
        </Reveal>
      </div>
    </section>
  );
}
