"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/icon";
import { useDismiss } from "@/components/ui/use-dismiss";

/** Button that opens a single-choice list. Arrow keys move, Enter selects, Escape closes. */
export function FilterMenu<T extends string>({
  label,
  triggerText,
  options,
  value,
  onChange,
  chevron = { className: "text-ink-soft" },
  triggerClassName,
  menuClassName,
}: {
  label: string;
  triggerText: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  chevron?: { stroke?: number; className?: string };
  triggerClassName: string;
  menuClassName: string;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (open) list.current?.querySelector<HTMLElement>("[aria-selected=true]")?.focus({ preventScroll: true });
  }, [open]);
  useDismiss(open, root, () => setOpen(false));

  const dismiss = () => {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (!open) return;
    if (e.key === "Escape") return dismiss();
    if (e.key === "Tab") return setOpen(false);
    const items = [...(list.current?.children ?? [])] as HTMLElement[];
    const at = items.indexOf(document.activeElement as HTMLElement);
    const next = { ArrowDown: at + 1, ArrowUp: at - 1 + items.length, Home: 0, End: items.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    items[next % items.length].focus({ preventScroll: true });
  };

  return (
    <div ref={root} className="relative" onKeyDown={onKeyDown}>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={`${label}: ${value}`}
        onClick={() => setOpen((o) => !o)}
        className={`flex cursor-pointer items-center rounded-full px-3.5 type-label-s whitespace-pre ${triggerClassName}`}
      >
        {triggerText}
        <Icon
          name="chevron-down"
          size={14}
          stroke={chevron.stroke}
          className={`transition-[rotate] duration-[250ms] ease-[ease] ${open ? "rotate-180" : ""} ${chevron.className ?? ""}`}
        />
      </button>
      {open && (
        <div
          ref={list}
          id={id}
          role="listbox"
          aria-label={label}
          className={`absolute z-10 w-[200px] rounded-2xl bg-surface p-1.5 shadow-[0_18px_40px_-16px_rgba(19,21,24,.28),0_0_0_1px_rgba(19,21,24,.08)] menu-pop ${menuClassName}`}
        >
          {options.map((option) => (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={option === value}
              tabIndex={-1}
              onClick={() => {
                onChange(option);
                dismiss();
              }}
              className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] px-3 py-[9px] text-left text-[12px]/[14.4px] hover:bg-ink/5 ${option === value ? "bg-ink/7 font-medium" : ""}`}
            >
              {option}
              {option === value && <span aria-hidden>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
