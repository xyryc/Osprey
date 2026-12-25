const tones = {
  amber: "bg-amber-soft",
  blue: "bg-blue-soft",
  coral: "bg-coral-soft",
  emerald: "bg-emerald-soft",
  violet: "bg-violet-soft",
  white: "bg-surface",
} as const;

export type InitialsTone = keyof typeof tones;

/** Round stand-in for a portrait: a person's initials on a soft tint. */
export function Initials({ children, tone, size = 36 }: { children: string; tone: InitialsTone; size?: number }) {
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full text-ink ${size < 32 ? "type-caption" : "type-label-s"} ${tones[tone]}`}
      style={{ width: size, height: size }}
    >
      {children}
    </span>
  );
}
