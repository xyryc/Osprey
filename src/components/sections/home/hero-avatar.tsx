/** Initials in a tinted circle. The thin ring only appears where the artwork is shrunk. */
export function HeroAvatar({
  ring = "after:border-surface",
  className,
  children,
}: {
  ring?: string;
  className: string;
  children: string;
}) {
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center rounded-full hairline desk:after:border-0 ${ring} ${className}`}
    >
      {children}
    </span>
  );
}
