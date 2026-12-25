import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "./icon";

const variants = {
  dark: "bg-ink text-white",
  white: "bg-surface text-ink",
  subtle: "bg-subtle text-ink",
  lime: "bg-lime text-ink",
  "ghost-inverse": "relative hairline after:border-line-inverse text-white",
  ghost: "text-ink",
} as const;

const sizes = {
  sm: "px-4 py-[9px] type-label-s",
  lg: "px-[22px] py-3.5 type-label-m",
} as const;

type Look = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** Trailing icon; arrow icons nudge on hover. */
  icon?: IconName;
  /** Rise 2px on hover. */
  lift?: boolean;
  /** Add the soft drop shadow on hover. */
  shadow?: boolean;
  children: ReactNode;
  className?: string;
};

function classes({ variant = "dark", size = "lg", lift, shadow, className }: Omit<Look, "children">) {
  return [
    "group/btn inline-flex w-max shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full whitespace-pre",
    "transition-[translate,box-shadow,background-color] duration-[350ms,350ms,300ms] ease-out-quint",
    variants[variant],
    sizes[size],
    lift ? "hover:-translate-y-0.5" : "",
    shadow ? "hover:shadow-[0_10px_24px_-10px_rgba(19,21,24,.45)]" : "",
    className ?? "",
  ].join(" ");
}

function Content({ size = "lg", icon, children }: Pick<Look, "size" | "icon" | "children">) {
  return (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} size={size === "sm" ? 14 : 16} className={nudge(icon)} />}
    </>
  );
}

/** Hover nudge for arrows inside a `group/btn` (or plain `group`) parent. */
export function nudge(icon: IconName) {
  if (icon === "arrow-up-right")
    return "transition-[translate] duration-[400ms] ease-out-quint group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5";
  return "";
}

export function ButtonLink({
  variant,
  size,
  icon,
  lift,
  shadow,
  className,
  children,
  ...props
}: Look & Omit<ComponentProps<typeof Link>, "children" | "className">) {
  return (
    <Link className={classes({ variant, size, lift, shadow, className })} {...props}>
      <Content size={size} icon={icon}>
        {children}
      </Content>
    </Link>
  );
}

export function Button({
  variant,
  size,
  icon,
  lift,
  shadow,
  className,
  children,
  ...props
}: Look & Omit<ComponentProps<"button">, "children" | "className">) {
  return (
    <button className={classes({ variant, size, lift, shadow, className })} {...props}>
      <Content size={size} icon={icon}>
        {children}
      </Content>
    </button>
  );
}
