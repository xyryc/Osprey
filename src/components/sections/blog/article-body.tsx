import { ShareLinks } from "@/components/blog/share-links";
import { Reveal } from "@/components/motion/reveal";
import type { Block } from "@/lib/posts";

const text =
  "text-[16px]/[25.6px] tracking-[-0.005em] text-[#666] tab:text-[17px]/[26.996px] desk:text-[18px]/[28.008px]";

export function ArticleBody({ title, blocks }: { title: string; blocks: Block[] }) {
  return (
    <section data-section="Body" className="px-5 pb-16 tab:px-8 tab:pb-20 desk:px-10 desk:pb-24">
      <div className="mx-auto flex max-w-[1200px] items-start gap-20">
        <aside className="hidden w-[260px] shrink-0 desk:block">
          <ShareLinks title={title} />
        </aside>
        <Reveal amount={0} className="flex min-w-0 flex-1 flex-col desk:max-w-[720px]">
          {blocks.map((block, i) => (
            <ArticleBlock key={i} block={block} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function ArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-10 type-heading-l text-black">{block.text}</h2>;
    case "p":
      return <p className={`mt-5 first:mt-0 ${text}`}>{block.text}</p>;
    case "list":
      return (
        <ul className={text}>
          {block.items.map((item) => (
            <li key={item} className="relative pl-[2ch] before:absolute before:left-0 before:content-['•']">
              {item}
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="my-10 border-l-[3px] border-lime py-1 pl-7">
          <p className="font-serif text-[26px]/[31.2px] tracking-[-0.01em] italic desk:text-[34px]/[40.8px]">
            {block.text}
          </p>
          <footer className="mt-3.5 text-[13px]/[20.02px] text-ink-soft">{block.cite}</footer>
        </blockquote>
      );
  }
}
