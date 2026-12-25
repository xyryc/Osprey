"use client";

import { motion, type HTMLMotionProps } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;

const tags = {
  div: motion.div,
  li: motion.li,
  p: motion.p,
  span: motion.span,
  section: motion.section,
  article: motion.article,
  form: motion.form,
} as const;

export type RevealProps = Omit<HTMLMotionProps<"div">, "initial" | "animate" | "whileInView"> & {
  as?: keyof typeof tags;
  /** Seconds. */
  delay?: number;
  duration?: number;
  ease?: readonly [number, number, number, number];
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  /** "load" plays on mount, "view" when `amount` of the element is visible. Both play once. */
  on?: "load" | "view";
  amount?: number;
};

/** Fade-and-rise used across the site. */
export function Reveal({
  as = "div",
  delay = 0,
  duration = 0.9,
  ease = EASE,
  x = 0,
  y = 32,
  scale = 1,
  rotate = 0,
  on = "view",
  amount = 0.2,
  ...props
}: RevealProps) {
  const Tag = tags[as] as typeof motion.div;
  const shown = { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 };
  return (
    <Tag
      initial={{ opacity: 0.001, x, y, scale, rotate }}
      {...(on === "load" ? { animate: shown } : { whileInView: shown, viewport: { once: true, amount } })}
      transition={{ type: "tween", delay, duration, ease: [...ease] }}
      {...props}
    />
  );
}
