import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Nav } from "@/components/layout/nav";
import { MotionSettings } from "@/components/motion/motion-settings";
import { SiteMotion } from "@/components/motion/site-motion";
import { site } from "@/lib/site";
import { geist, geistMono, instrumentSerif } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.name} — Sales intelligence that finds your next best customer`,
  description: site.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}>
      <body>
        <MotionSettings>
          <Nav />
          <main className="overflow-x-clip">{children}</main>
          <Footer />
        </MotionSettings>
        <SiteMotion />
      </body>
    </html>
  );
}
