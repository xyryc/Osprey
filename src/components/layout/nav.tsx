"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { menuLinks, navLinks } from "@/lib/site";
import { pauseScroll } from "@/components/motion/site-motion";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";

const spring = { type: "spring", bounce: 0.2, duration: 0.4 } as const;

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    pauseScroll(open);
    return () => pauseScroll(false);
  }, [open]);

  const section = `/${pathname.split("/")[1]}`;

  return (
    <header data-section="Nav" className="sticky top-0 z-5 bg-canvas px-5 py-4 tab:px-8 desk:px-10 desk:py-5">
      <div className="mx-auto flex h-[38px] max-w-[1344px] items-center justify-between desk:h-11">
        <div className="flex desk:flex-1">
          <Logo uppercase />
        </div>

        <nav
          aria-label="Main"
          className="relative hidden hairline items-center gap-1 overflow-clip rounded-full bg-surface px-1.5 py-1 desk:flex"
        >
          {navLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={section === href ? "page" : undefined}
              className="rounded-full px-3.5 py-2 type-label-m whitespace-pre text-ink-soft transition-colors duration-250 hover:bg-subtle aria-[current=page]:bg-subtle aria-[current=page]:text-ink"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2 desk:flex-1">
          <Link href="/contact" className="link-fade hidden px-4 py-[9px] type-label-s desk:block">
            Sign in
          </Link>
          <ButtonLink href="/contact" size="sm" icon="arrow-up-right" lift className="max-[359px]:[&_svg]:hidden">
            Book a demo
          </ButtonLink>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="relative hairline cursor-pointer rounded-full bg-surface p-2.5 desk:hidden"
          >
            {open ? <CloseBars /> : <Icon name="menu" size={18} stroke={2} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden desk:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={spring}
          >
            <div className="flex flex-col gap-1 pt-5 pb-2">
              {menuLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl bg-surface px-4 py-3.5 transition-colors duration-250 hover:bg-subtle"
                >
                  <span className="type-heading-m">{label}</span>
                  <Icon name="arrow-up-right" size={14} className="text-ink-faint" />
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex justify-center rounded-full bg-ink px-[22px] py-4 type-label-m text-white"
              >
                Book a demo
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function CloseBars() {
  return (
    <span aria-hidden className="relative block size-[18px]">
      {[45, -45].map((angle) => (
        <motion.span
          key={angle}
          initial={{ rotate: 0 }}
          animate={{ rotate: angle }}
          transition={spring}
          className="absolute top-2 left-px h-0.5 w-4 rounded-full bg-ink"
        />
      ))}
    </span>
  );
}
