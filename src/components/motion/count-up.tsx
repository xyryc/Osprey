"use client";

import { useEffect, useRef } from "react";

const NUMBER = /^([^\d-]*)(\d{1,3}(?:,\d{3})*(?:\.\d+)?|\d+(?:\.\d+)?)(.*)$/;

/** Counts from 0 to the number inside `value` ("$2.4B", "4,000+") once 60% of it is visible. Only for text drawn at 30px or larger. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(NUMBER);
    if (!el || !match || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (parseFloat(getComputedStyle(el).fontSize) * (el.currentCSSZoom ?? 1) < 30) return;
    const [, before, digits, after] = match;
    const target = parseFloat(digits.replace(/,/g, ""));
    const decimals = (digits.split(".")[1] ?? "").length;
    const print = (n: number) =>
      `${before}${n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${after}`;

    let frame = 0;
    if (el.getBoundingClientRect().top > innerHeight * 0.9) el.textContent = before + (0).toFixed(decimals) + after;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1500);
          el.textContent = print(target * (t === 1 ? 1 : 1 - 2 ** (-10 * t)));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}
