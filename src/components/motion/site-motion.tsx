"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

let lenis: Lenis | null = null;

/** Smooth-scrolls to a page offset, falling back to native scrolling on touch or reduced motion. */
export function scrollToY(top: number, duration = 1.1) {
  if (lenis) lenis.scrollTo(top, { duration });
  else window.scrollTo({ top, behavior: "smooth" });
}

/** Holds page scrolling, e.g. while the mobile menu is open. */
export function pauseScroll(paused: boolean) {
  if (paused) lenis?.stop();
  else lenis?.start();
}

/**
 * Site-wide scroll effects:
 * - Lenis smooth scrolling (mouse and trackpad only)
 * - [data-grow] chart reveals
 * - [data-parallax="0.2"] layers that drift with scroll and pointer
 */
export function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const finePointer = matchMedia("(pointer: fine)").matches;
    const root = document.documentElement;

    if (!matchMedia("(pointer: coarse)").matches) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
        smoothWheel: true,
      });
    }

    // Chart reveals. Each element waits for its nearest ancestor at least 40px tall.
    const groups = new Map<Element, Element[]>();
    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          groups.get(target)?.forEach((el) => el.setAttribute("data-grown", ""));
          groups.delete(target);
          observer.unobserve(target);
        }
      },
      { threshold: 0.25 },
    );
    const collect = () => {
      document.querySelectorAll<HTMLElement>("[data-grow]:not([data-grown])").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        let trigger = el.parentElement ?? el;
        while (trigger.parentElement && trigger.offsetHeight < 40) trigger = trigger.parentElement;
        const group = groups.get(trigger);
        if (group) group.push(el);
        else {
          groups.set(trigger, [el]);
          observer.observe(trigger);
        }
      });
    };
    root.classList.add("motion-ready");
    const mutations = new MutationObserver(collect);

    // Attributes and inline styles are only written once the page has loaded and gone idle, i.e. after hydration.
    let hydrated = false;
    let idle = 0;
    const begin = () => {
      hydrated = true;
      collect();
      mutations.observe(document.body, { childList: true, subtree: true });
    };
    const whenIdle = () => {
      if ("requestIdleCallback" in window) idle = requestIdleCallback(begin, { timeout: 500 });
      else begin();
    };
    if (document.readyState === "complete") whenIdle();
    else addEventListener("load", whenIdle, { once: true });

    // Parallax and the Lenis clock share one frame loop.
    let pointerX = 0;
    let pointerY = 0;
    let easedX = 0;
    let easedY = 0;
    let frame = 0;
    const onPointer = (e: PointerEvent) => {
      pointerX = e.clientX / innerWidth - 0.5;
      pointerY = e.clientY / innerHeight - 0.5;
    };
    if (finePointer) addEventListener("pointermove", onPointer, { passive: true });
    const tick = (time: number) => {
      lenis?.raf(time);
      easedX += (pointerX - easedX) * 0.08;
      easedY += (pointerY - easedY) * 0.08;
      if (hydrated) document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const depth = Number(el.dataset.parallax);
        el.style.translate = `${(easedX * depth * 40).toFixed(2)}px ${(-scrollY * depth + easedY * depth * 30).toFixed(2)}px`;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      if (idle) cancelIdleCallback(idle);
      removeEventListener("load", whenIdle);
      removeEventListener("pointermove", onPointer);
      mutations.disconnect();
      observer.disconnect();
      root.classList.remove("motion-ready");
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // New page: start at the top without easing.
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
