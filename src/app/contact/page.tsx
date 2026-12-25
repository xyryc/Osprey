import type { Metadata } from "next";
import { Faq } from "@/components/sections/contact/faq";
import { Hero } from "@/components/sections/contact/hero";
import { NextSteps } from "@/components/sections/contact/next-steps";
import { Offices } from "@/components/sections/contact/offices";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact — Book a demo or talk to sales | ${site.name}`,
};

export default function ContactPage() {
  return (
    <>
      <Hero />
      <NextSteps />
      <Offices />
      <Faq />
    </>
  );
}
