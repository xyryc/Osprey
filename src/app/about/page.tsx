import type { Metadata } from "next";
import { Careers } from "@/components/sections/about/careers";
import { Facts } from "@/components/sections/about/facts";
import { Hero } from "@/components/sections/about/hero";
import { Investors } from "@/components/sections/about/investors";
import { Story } from "@/components/sections/about/story";
import { Team } from "@/components/sections/about/team";
import { Values } from "@/components/sections/about/values";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `About — The team behind the product | ${site.name}`,
};

export default function AboutPage() {
  return (
    <>
      <Hero />
      <Facts />
      <Story />
      <Values />
      <Team />
      <Investors />
      <Careers />
    </>
  );
}
