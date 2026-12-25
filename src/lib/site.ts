/**
 * Brand and navigation in one place.
 * NEXT_PUBLIC_BRAND_NAME overrides the name at build time (used when comparing layouts).
 */
const name = process.env.NEXT_PUBLIC_BRAND_NAME ?? "Osprey";

export const site = {
  name,
  wordmark: process.env.NEXT_PUBLIC_BRAND_WORDMARK ?? name.toUpperCase(),
  company: "Rune Software",
  appHost: `app.${name.toLowerCase()}.io`,
  tagline: "Sales intelligence for teams that would rather sell than search.",
} as const;

export const navLinks = [
  { label: "Product", href: "/product" },
  { label: "Customers", href: "/customers" },
  { label: "Resources", href: "/blog" },
  { label: "Pricing", href: "/pricing" },
] as const;

export const menuLinks = [
  ...navLinks,
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

type FooterLink = { label: string; href: string; badge?: string };
type FooterColumn = { title: string; href?: string; links: FooterLink[] };

export const footerColumns: FooterColumn[] = [
  {
    title: "Product",
    href: "/product",
    links: ["Lead Explorer", "AI Scoring", "Intent Signals", "Enrichment", "Pipeline", "Copilot"].map(
      (label) => ({ label, href: "/product" }),
    ),
  },
  {
    title: "Solutions",
    href: "/customers",
    links: ["Sales teams", "Agencies", "Founders", "RevOps", "Marketing"].map((label) => ({
      label,
      href: "/customers",
    })),
  },
  {
    title: "Resources",
    href: "/blog",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Guides", href: "/blog" },
      { label: "Reports", href: "/blog" },
      { label: "Webinars", href: "/blog" },
      { label: "Help center", href: "/contact" },
      { label: "API docs", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Customers", href: "/customers" },
      { label: "Partners", href: "/about" },
      { label: "Careers", href: "/about", badge: "Hiring" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
