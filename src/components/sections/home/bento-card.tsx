import type { ReactNode } from "react";

const tones = {
  subtle: { card: "bg-subtle", title: "text-ink", text: "text-ink-soft" },
  outline: { card: "relative hairline bg-surface", title: "text-ink", text: "text-ink-soft" },
  violet: { card: "bg-violet", title: "text-white", text: "text-white" },
  inverse: { card: "bg-inverse", title: "text-white", text: "text-ink-inverse-muted" },
} as const;

/** Shell shared by the feature cards: title, one-line pitch and a product mockup below. */
export function BentoCard({
  title,
  description,
  badge,
  tone = "subtle",
  className = "",
  children,
}: {
  title: string;
  description: string;
  badge?: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
}) {
  const look = tones[tone];
  return (
    <article
      className={`flex flex-col gap-[22px] overflow-clip rounded-[28px] p-7 ${look.card} ${className}`}
    >
      <header className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <h3 className={`type-heading-s ${look.title}`}>{title}</h3>
          {badge}
        </div>
        <p className={`type-body-s ${look.text}`}>{description}</p>
      </header>
      {children}
    </article>
  );
}
