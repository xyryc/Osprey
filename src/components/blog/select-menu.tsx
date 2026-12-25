"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { useDismiss } from "@/components/ui/use-dismiss";

/** Button that opens a small list of options. Closes on outside press, Escape, resize, or scrolling away. */
export function SelectMenu<T extends string>({
  label,
  options,
  value,
  onChange,
  align = "right",
  className = "",
  iconStroke,
  children,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  align?: "left" | "right";
  className?: string;
  iconStroke?: number;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();

  useEffect(() => {
    if (open) list.current?.querySelector<HTMLElement>("[aria-selected=true]")?.focus({ preventScroll: true });
  }, [open]);
  useDismiss(open, root, () => setOpen(false));

  const dismiss = () => {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  const choose = (option: T) => {
    onChange(option);
    dismiss();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") return dismiss();
    if (e.key === "Tab") return setOpen(false);
    const items = [...(list.current?.children ?? [])] as HTMLElement[];
    const at = items.indexOf(document.activeElement as HTMLElement);
    const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: items.length - 1 }[e.key];
    if (to !== undefined) {
      e.preventDefault();
      items[(to + items.length) % items.length].focus({ preventScroll: true });
    } else if ((e.key === "Enter" || e.key === " ") && at >= 0) {
      e.preventDefault();
      choose(options[at]);
    }
  };

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(!open)}
        className={`flex cursor-pointer items-center type-label-s whitespace-pre ${className}`}
      >
        {children}
        <Icon
          name="chevron-down"
          size={14}
          stroke={iconStroke}
          className={`transition-transform duration-[250ms] ease-[ease] ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul
          ref={list}
          id={id}
          role="listbox"
          aria-label={label}
          onKeyDown={onKeyDown}
          className={`menu-pop absolute top-[calc(100%+8px)] z-20 w-[200px] rounded-2xl bg-surface p-1.5 type-label-s text-ink-soft shadow-[0_18px_40px_-16px_rgba(19,21,24,.28),0_0_0_1px_rgba(19,21,24,.08)] ${align === "right" ? "right-0" : "left-0"}`}
        >
          {options.map((option) => (
            <li
              key={option}
              role="option"
              aria-selected={option === value}
              tabIndex={-1}
              onClick={() => choose(option)}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-[10px] px-3 py-[9px] hover:bg-ink/5 focus-visible:outline-none focus-visible:bg-ink/5 aria-selected:bg-ink/[0.07]"
            >
              {option}
              {option === value && <span aria-hidden>✓</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
