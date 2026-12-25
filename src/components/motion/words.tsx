"use client";

import { motion } from "motion/react";
import { Children, isValidElement, type ReactNode } from "react";
import { EASE } from "./reveal";

const word = {
  hidden: { opacity: 0.001, y: 48, filter: "blur(6px)" },
  shown: (delay: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "tween" as const, delay, duration: 1.1, ease: [...EASE] as [number, number, number, number] },
  }),
};

/** Children with neighbouring text joined, so `Built for{" "}` counts as one piece of text. */
function pieces(node: ReactNode) {
  return Children.toArray(node).reduce<ReturnType<typeof Children.toArray>>((list, child) => {
    const last = list.at(-1);
    const isText = typeof child === "string" || typeof child === "number";
    if (isText && typeof last === "string") list[list.length - 1] = last + child;
    else list.push(isText ? String(child) : child);
    return list;
  }, []);
}

/** Counts how many stagger steps a node uses, matching the way text is split below. */
function countSteps(node: ReactNode): number {
  return pieces(node).reduce<number>((n, child) => {
    if (typeof child === "string") return n + child.split(" ").length;
    if (isValidElement<{ children?: ReactNode }>(child))
      return n + (child.type === "br" ? 0 : countSteps(child.props.children));
    return n;
  }, 0);
}

function split(node: ReactNode, start: number, step: number, from: number): ReactNode {
  let index = from;
  return pieces(node).map((child, i) => {
    if (typeof child === "string") {
      const parts = child.split(" ");
      return parts.map((text, j) => {
        const delay = start + index++ * step;
        return (
          <span key={`${i}-${j}`}>
            {text && (
              <motion.span className="inline-block" variants={word} custom={delay}>
                {text}
              </motion.span>
            )}
            {j < parts.length - 1 && " "}
          </span>
        );
      });
    }
    if (isValidElement<{ children?: ReactNode; className?: string }>(child)) {
      if (child.type === "br") return child;
      const at = index;
      index += countSteps(child.props.children);
      const Inner = child.type as "em";
      return (
        <Inner key={i} className={child.props.className}>
          {split(child.props.children, start, step, at)}
        </Inner>
      );
    }
    return child;
  });
}

const tags = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p, div: motion.div } as const;

/**
 * Heading that blurs in word by word. Accepts plain text plus <em>, <span> and <br>.
 * For multi-line headings pass one block per line inside a `div`; steps keep counting across lines.
 */
export function Words({
  as = "h2",
  delay = 0.08,
  step = 0.08,
  on = "view",
  amount = 0.3,
  className,
  children,
}: {
  as?: keyof typeof tags;
  delay?: number;
  step?: number;
  on?: "load" | "view";
  amount?: number;
  className?: string;
  children: ReactNode;
}) {
  const Tag = tags[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      initial="hidden"
      {...(on === "load" ? { animate: "shown" } : { whileInView: "shown", viewport: { once: true, amount } })}
    >
      {split(children, delay, step, 0)}
    </Tag>
  );
}
