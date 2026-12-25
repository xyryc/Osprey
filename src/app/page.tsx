import { FinalCta } from "@/components/layout/final-cta";
import { About } from "@/components/sections/home/about";
import { FeaturesBento } from "@/components/sections/home/features-bento";
import { Hero } from "@/components/sections/home/hero";
import { Integrations } from "@/components/sections/home/integrations";
import { LogoStrip } from "@/components/sections/home/logo-strip";
import { ProductTour } from "@/components/sections/home/product-tour";
import { RequestDemo } from "@/components/sections/home/request-demo";
import { Resources } from "@/components/sections/home/resources";
import { Testimonials } from "@/components/sections/home/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <About />
      <FeaturesBento />
      <ProductTour />
      <Integrations />
      <Testimonials />
      <RequestDemo />
      <Resources />
      <FinalCta whiteOutline className="pt-16 tab:pt-20 desk:pt-[120px]" />
    </>
  );
}
