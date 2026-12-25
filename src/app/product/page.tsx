import type { Metadata } from "next";
import { FinalCta } from "@/components/layout/final-cta";
import { Analyze } from "@/components/sections/product/analyze";
import { Copilot } from "@/components/sections/product/copilot";
import { Discover } from "@/components/sections/product/discover";
import { Engage } from "@/components/sections/product/engage";
import { Enrich } from "@/components/sections/product/enrich";
import { Hero } from "@/components/sections/product/hero";
import { ModuleNav } from "@/components/sections/product/module-nav";
import { Score } from "@/components/sections/product/score";
import { Security } from "@/components/sections/product/security";
import { Signals } from "@/components/sections/product/signals";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Product — Lead discovery, AI scoring & intent signals | ${site.name}`,
};

export default function ProductPage() {
  return (
    <>
      <Hero />
      <ModuleNav />
      <Discover />
      <Score />
      <Signals />
      <Enrich />
      <Engage />
      <Analyze />
      <Copilot />
      <Security />
      <FinalCta />
    </>
  );
}
