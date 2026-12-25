const sizes = {
  sm: "size-6 text-[10px]/[12px] font-medium",
  caption: "size-6 type-caption",
  md: "size-9 text-[10px]/[12px] font-medium",
  lg: "size-10 text-[12px]/[14.4px] font-medium",
} as const;

/** Author initials on a lime disc. */
export function Avatar({
  initials,
  size = "sm",
  className = "",
}: {
  initials: string;
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full bg-lime-soft text-ink ${sizes[size]} ${className}`}
    >
      {initials}
    </span>
  );
}
