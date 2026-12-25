import type { Metadata } from "next";
import { FinalCta } from "@/components/layout/final-cta";
import { AddOns } from "@/components/sections/pricing/add-ons";
import { BillingProvider } from "@/components/sections/pricing/billing";
import { ComparePlans } from "@/components/sections/pricing/compare-plans";
import { Faq } from "@/components/sections/pricing/faq";
import { Hero } from "@/components/sections/pricing/hero";
import { Plans } from "@/components/sections/pricing/plans";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Pricing — Plans for every revenue team | ${site.name}`,
};

export default function PricingPage() {
  return (
    <>
      <BillingProvider>
        <Hero />
        <Plans />
      </BillingProvider>
      <ComparePlans />
      <AddOns />
      <Faq />
      <FinalCta />
    </>
  );
}
