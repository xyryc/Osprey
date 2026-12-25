# Osprey

A 17-page marketing site for a fictional sales intelligence product, built with Next.js, TypeScript and Tailwind CSS.

![Osprey home page](docs/screenshots/home.webp)

## Features

- 17 statically generated pages, including a blog with nine articles
- Responsive layouts for desktop, tablet and phone
- Scroll reveals, staggered headlines, count-ups and animated charts, with support for reduced motion
- Interactive product tour, monthly and annual pricing toggle, FAQ accordions, blog search and filters
- Brand name, navigation and footer links set in one file

## Screenshots

| Product tour | Features |
| --- | --- |
| ![Product tour](docs/screenshots/home-tour.webp) | ![Features](docs/screenshots/home-features.webp) |
| **Product** | **Customers** |
| ![Product page](docs/screenshots/product.webp) | ![Customers page](docs/screenshots/customers.webp) |
| **Pricing** | **About** |
| ![Pricing page](docs/screenshots/pricing.webp) | ![About page](docs/screenshots/about.webp) |
| **Contact** | **Blog** |
| ![Contact page](docs/screenshots/contact.webp) | ![Blog page](docs/screenshots/blog.webp) |

### Mobile

<p>
  <img src="docs/screenshots/mobile-home.webp" width="30%" alt="Home page on a phone">
  <img src="docs/screenshots/mobile-pricing.webp" width="30%" alt="Pricing page on a phone">
  <img src="docs/screenshots/mobile-blog.webp" width="30%" alt="Blog on a phone">
</p>

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- [Motion](https://motion.dev) for animation
- [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling

## Getting started

```bash
git clone https://github.com/xyryc/Osprey.git
cd Osprey
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build`, then `npm start`.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/product` | Product |
| `/customers` | Customers |
| `/pricing` | Pricing |
| `/about` | About |
| `/contact` | Contact and demo request |
| `/blog` | Blog index |
| `/blog/[slug]` | Nine articles |
| `/design-system` | Colours and typography (not linked from the site) |

## Project structure

```
src/
├── app/                  Routes, fonts and global styles
├── components/
│   ├── blog/             Post cards, menus, newsletter
│   ├── layout/           Nav, footer, closing banner
│   ├── motion/           Reveals, headlines, count-ups, scroll effects
│   ├── sections/<page>/  Sections for each page
│   └── ui/               Buttons, icons, logo, accordion
└── lib/
    ├── site.ts           Brand name, navigation and footer links
    └── posts.ts          Blog posts
```

Colour tokens and the type scale are in `src/app/globals.css`.

## Notes

- The company, customers, reviews, statistics and compliance claims are placeholder content.
- Forms show a confirmation but do not send data anywhere.

## Credits

The design is a recreation of the [Quarro](https://quarro.framer.website/) Framer site. The original design and images belong to their respective owners.
