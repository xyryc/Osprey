import type { Metadata } from "next";
import { Colours } from "@/components/sections/design-system/colours";
import { Hero } from "@/components/sections/design-system/hero";
import { Typography } from "@/components/sections/design-system/typography";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Design system | ${site.name}`,
};

export default function DesignSystemPage() {
  return (
    <>
      <Hero />
      <Colours />
      <Typography />
    </>
  );
}
