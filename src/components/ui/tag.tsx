import type { ReactNode } from "react";

const tones = {
  subtle: "bg-subtle text-ink",
  surface: "bg-surface text-ink",
  lime: "bg-lime-soft text-ink",
  inverse: "bg-inverse-raised text-white",
} as const;

/** Small pill label used above section headings. */
export function Tag({
  children,
  dot = "#A4A9B2",
  tone = "subtle",
  className,
}: {
  children: ReactNode;
  dot?: string | null;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex w-max items-center gap-1.5 rounded-full py-1 pr-2.5 pl-2 type-label-s whitespace-pre ${tones[tone]} ${className ?? ""}`}
    >
      {dot && <Dot color={dot} />}
      {children}
    </span>
  );
}

export function Dot({ color, size = 6, className }: { color: string; size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`block shrink-0 rounded-full ${className ?? ""}`}
      style={{ width: size, height: size, background: color }}
    />
  );
}
