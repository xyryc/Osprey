import type { ReactNode } from "react";

/** Green pill used in the product mockups for statuses and gains. */
export function StatusPill({ children }: { children: ReactNode }) {
  return (
    <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-soft py-1 pr-2.5 pl-2 type-label-s whitespace-nowrap">
      {children}
    </span>
  );
}
