import type { Metadata } from "next";
import { FinalCta } from "@/components/layout/final-cta";
import { CaseStudies } from "@/components/sections/customers/case-studies";
import { FeaturedStory } from "@/components/sections/customers/featured-story";
import { Hero } from "@/components/sections/customers/hero";
import { LogoWall } from "@/components/sections/customers/logo-wall";
import { TestimonialWall } from "@/components/sections/customers/testimonial-wall";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Customers — How teams grow pipeline | ${site.name}`,
};

export default function CustomersPage() {
  return (
    <>
      <Hero />
      <FeaturedStory />
      <LogoWall />
      <CaseStudies />
      <TestimonialWall />
      <FinalCta />
    </>
  );
}
