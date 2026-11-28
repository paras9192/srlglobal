"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const revealed = new WeakSet<Element>();

/**
 * Fades in every `.reveal` element as it scrolls into view.
 *
 * Uses the Web Animations API instead of toggling a class: the layout hydrates
 * before page content, so mutating `className` here would make React see a
 * server/client attribute mismatch on elements that haven't hydrated yet.
 * `element.animate()` touches no attributes, so hydration is unaffected.
 */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const easing =
      getComputedStyle(document.documentElement).getPropertyValue("--ease").trim() || "ease-out";
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          revealed.add(e.target);
          io.unobserve(e.target);
          e.target.animate(
            [
              { opacity: 0, transform: "translateY(30px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 900, easing, fill: "forwards" },
          );
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    const watch = (root: ParentNode) =>
      root.querySelectorAll(".reveal").forEach((el) => {
        if (!revealed.has(el)) io.observe(el);
      });
    watch(document);
    // Also pick up .reveal elements that mount later (streamed sections, client components
    // that swap their markup, e.g. a video tile switching to its player); otherwise they'd stay hidden.
    const mo = new MutationObserver((records) =>
      records.forEach((r) =>
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches(".reveal") && !revealed.has(n)) io.observe(n);
          watch(n);
        }),
      ),
    );
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);
  return null;
}
