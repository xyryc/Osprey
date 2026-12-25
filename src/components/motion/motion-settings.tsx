"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Drops movement from reveals for visitors who ask for reduced motion; fades stay. */
export function MotionSettings({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
