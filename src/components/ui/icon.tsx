import { ICONS, type IconName } from "./icon-paths";

export type { IconName };

type Props = {
  name: IconName;
  /** Rendered size in px. */
  size?: number;
  /** Stroke width in px, independent of size. */
  stroke?: number;
  className?: string;
};

/** Single-colour icon that inherits `currentColor`. */
export function Icon({ name, size = 16, stroke = 1.8, className }: Props) {
  const icon = ICONS[name];
  const solid = "solid" in icon;
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox={`0 0 ${icon.size} ${icon.size}`}
      fill={solid ? "currentColor" : "none"}
      stroke={solid ? undefined : "currentColor"}
      strokeWidth={solid ? undefined : (stroke * icon.size) / size}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`block shrink-0 overflow-visible ${className ?? ""}`}
    >
      {icon.paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
