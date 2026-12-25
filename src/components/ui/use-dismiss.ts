import { useEffect, type RefObject } from "react";

/** How far the page may drift before an open menu closes, so the tail of a smooth scroll does not shut it. */
const SCROLL_TOLERANCE = 80;

/** Closes an open menu on an outside press, a resize, or once the page has scrolled away from it. */
export function useDismiss(open: boolean, root: RefObject<HTMLElement | null>, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const openedAt = scrollY;
    const onPress = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) close();
    };
    const onScroll = () => {
      if (Math.abs(scrollY - openedAt) > SCROLL_TOLERANCE) close();
    };
    document.addEventListener("pointerdown", onPress);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", onPress);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", close);
    };
    // `close` only sets state, so the listeners need not follow its identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, root]);
}
