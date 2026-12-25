"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToY } from "@/components/motion/site-motion";
import { Icon } from "@/components/ui/icon";
import { moduleId, modules } from "./module";

/** How far below the menu a module may start and still count as the current one. */
const SPY_OFFSET = 40;
/** Gap left between the menu and the module it scrolls to. */
const SCROLL_OVERLAP = 16;

const twoDigits = (index: number) => String(index + 1).padStart(2, "0");

const pill =
  "flex cursor-pointer items-center gap-2 rounded-full px-[18px] py-2.5 transition-[background-color] duration-250 select-none";

/** Sticky module menu: a row of links on wide screens, a dropdown on phones. */
export function ModuleNav() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [past, setPast] = useState(false);

  useEffect(() => {
    const update = () => {
      const nav = root.current;
      if (!nav) return;
      const top = parseFloat(getComputedStyle(nav).top);
      const line = top + nav.offsetHeight + SPY_OFFSET;
      const sections = modules.map((name) => document.getElementById(moduleId(name)));
      setActive(
        Math.max(
          0,
          sections.findLastIndex((section) => section && section.getBoundingClientRect().top <= line),
        ),
      );
      const last = sections.at(-1);
      setPast(!!last && last.getBoundingClientRect().bottom < top + 120);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  const goTo = (index: number) => {
    const nav = root.current;
    const section = document.getElementById(moduleId(modules[index]));
    if (!nav || !section) return;
    setActive(index);
    const offset = parseFloat(getComputedStyle(nav).top) + nav.offsetHeight - SCROLL_OVERLAP;
    scrollToY(section.getBoundingClientRect().top + scrollY - offset);
  };

  return (
    <section
      ref={root}
      data-section="Module nav"
      inert={past}
      className={`pointer-events-none sticky top-[78px] z-4 flex justify-center px-5 pb-6 transition-opacity duration-300 ease-[ease] tab:top-[82px] tab:px-8 desk:top-24 desk:px-10 ${past ? "opacity-0" : ""}`}
    >
      <nav
        aria-label="Product modules"
        className={`relative hairline rounded-full bg-surface p-[5px] shadow-[0_8px_24px_rgba(19,21,24,.08)] ${past ? "" : "pointer-events-auto"}`}
      >
        <ModuleSelect active={active} onSelect={goTo} />
        <ul className="hidden gap-1 tab:flex">
          {modules.map((name, i) => (
            <li key={name}>
              <button
                type="button"
                aria-current={i === active || undefined}
                onClick={() => goTo(i)}
                className={`${pill} ${i === active ? "bg-ink" : ""}`}
              >
                <span className={`type-mono-s ${i === active ? "text-lime" : "text-ink-faint"}`}>{twoDigits(i)}</span>
                <span className={`type-label-m ${i === active ? "text-white" : "text-ink-soft"}`}>{name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

function ModuleSelect({ active, onSelect }: { active: number; onSelect: (index: number) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    list.current?.querySelector<HTMLElement>("[aria-current]")?.focus({ preventScroll: true });
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const close = () => setOpen(false);
    document.addEventListener("pointerdown", onPointerDown);
    addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      removeEventListener("resize", close);
    };
  }, [open]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) return;
    if (e.key === "Escape") {
      setOpen(false);
      trigger.current?.focus();
      return;
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const options = [...(list.current?.querySelectorAll("button") ?? [])];
    const current = options.indexOf(document.activeElement as HTMLButtonElement);
    options[(current + step + options.length) % options.length]?.focus();
  };

  return (
    <div ref={root} onKeyDown={onKeyDown} className="tab:hidden">
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="module-menu"
        onClick={() => setOpen(!open)}
        className={`${pill} bg-ink`}
      >
        <span className="type-mono-s text-lime">{twoDigits(active)}</span>
        <span className="type-label-m text-white">{modules[active]}</span>
        <Icon name="chevron-down" size={14} stroke={2} className="text-white" />
      </button>
      {open && (
        <ul
          ref={list}
          id="module-menu"
          className="absolute top-[53px] left-1/2 -ml-[110px] w-[220px] menu-pop rounded-2xl bg-surface p-1.5 text-[12px]/[14px] shadow-[0_18px_40px_-16px_rgba(19,21,24,.28),0_0_0_1px_rgba(19,21,24,.08)]"
        >
          {modules.map((name, i) => (
            <li key={name}>
              <button
                type="button"
                aria-current={i === active || undefined}
                onClick={() => {
                  setOpen(false);
                  onSelect(i);
                }}
                className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] px-3 py-[9px] hover:bg-inverse/5 aria-[current]:bg-inverse/7 aria-[current]:font-medium"
              >
                <span>
                  <span className="mr-2.5 font-mono text-[0.85em] leading-none opacity-45">{twoDigits(i)}</span>
                  {name}
                </span>
                {i === active && <span aria-hidden className="leading-4">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
