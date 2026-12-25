"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Period = "monthly" | "annual";

const BillingContext = createContext<{ period: Period; touched: boolean; choose: (period: Period) => void } | null>(
  null,
);

/** Shares the billing period chosen in the hero with the plan cards below it. */
export function BillingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ period: Period; touched: boolean }>({ period: "annual", touched: false });
  return (
    <BillingContext value={{ ...state, choose: (period) => setState({ period, touched: true }) }}>
      {children}
    </BillingContext>
  );
}

export function useBilling() {
  const billing = useContext(BillingContext);
  if (!billing) throw new Error("useBilling needs a BillingProvider above it");
  return billing;
}
