"use client";

import { useEffect } from "react";

const blocks = [
  "#content section",
  "#content > div:not(:has(section))",
  "#content > main > div:not(:has(section))",
  "main:not(#content main) section",
  ".ue-entry-art",
  ".ue-entry-panel",
  ".ue-panel",
  ".ue-metrics",
  ".ue-table-scroll",
  ".premium-footer .footer-statement",
  ".premium-footer .footer-columns",
].join(", ");

const details = [
  "#content :is(h2, h3, article, figure)",
  "#content section :is(img, video):not(figure *, article *)",
  "#content :is(.ug-grid, .fac-photo-grid, .sp-gallery-grid, .faq-sidebar, .dashboard-cards) > *",
].join(", ");

const excluded = ".knowledge-loader, .school-chat, [role='dialog'], .ue-overlay, .video-hero, .faculty-hero";

export default function SectionMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !("animate" in Element.prototype)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observed = new WeakSet<Element>();
    const running = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      const siblings = new Map<Element, number>();
      for (const { isIntersecting, target, intersectionRect } of entries) {
        if (!isIntersecting || intersectionRect.height === 0) continue;
        observer.unobserve(target);
        if (preference.matches || target.matches(":focus-within")) continue;

        const detail = target.matches(details);
        const parent = target.parentElement;
        const order = detail && parent ? siblings.get(parent) ?? 0 : 0;
        if (detail && parent) siblings.set(parent, order + 1);
        const media = target.matches("img, video, figure");
        const animation = target.animate(
          detail
            ? [
                { opacity: .32, translate: media ? "0 18px" : "0 28px", scale: media ? ".975" : ".99" },
                { opacity: 1, translate: "0 0", scale: "1" },
              ]
            : [{ opacity: .7 }, { opacity: 1 }],
          {
            duration: detail ? 650 : 540,
            delay: Math.min(order, 4) * 65,
            easing: "cubic-bezier(.22, 1, .36, 1)",
            fill: "backwards",
          },
        );
        running.add(animation);
        const clear = () => running.delete(animation);
        animation.addEventListener("finish", clear, { once: true });
        animation.addEventListener("cancel", clear, { once: true });
      }
    }, { rootMargin: "0px 0px -8px 0px" });

    const observe = () => {
      const loader = document.querySelector("#content > .knowledge-loader");
      for (const target of document.querySelectorAll(blocks + ", " + details)) {
        if (observed.has(target) || target.closest(excluded)) continue;
        if (loader && target.closest("#content")) continue;
        if (target.matches("h3, img, video") && target.closest("article, figure")) continue;
        observed.add(target);
        observer.observe(target);
      }
    };

    const cancelMotion = () => {
      for (const animation of running) animation.cancel();
    };
    const changes = new MutationObserver(observe);
    observe();
    changes.observe(document.body, { childList: true, subtree: true });
    preference.addEventListener("change", cancelMotion);

    return () => {
      changes.disconnect();
      observer.disconnect();
      preference.removeEventListener("change", cancelMotion);
      cancelMotion();
    };
  }, []);

  return null;
}
