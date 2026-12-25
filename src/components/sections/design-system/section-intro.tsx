/** Numbered eyebrow, title and description at the top of each design system section. */
export function SectionIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="type-mono-s text-ink-faint">{eyebrow}</p>
      <h2 className="type-display-m">{title}</h2>
      <p className="max-w-[560px] type-body-m text-ink-soft">{text}</p>
    </div>
  );
}
