"use client";

import { useEffect } from "react";

const sections = [
  "#content section",
  "#content section h2",
  "#content .school-details-grid > article",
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

export default function SectionMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observed = new WeakSet<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (entry.target.getBoundingClientRect().height === 0) continue;
        const style = entry.target.matches("h2, article") ? "school-detail-entered" : "school-section-entered";
        entry.target.classList.add(style);
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -6% 0px" });

    const observeSections = () => {
      const loadingHome = document.querySelector("#content > .knowledge-loader");
      for (const section of document.querySelectorAll(sections)) {
        if (observed.has(section) || section.closest(".knowledge-loader, [role='dialog'], .ue-overlay")) continue;
        if (loadingHome && section.closest("#content")) continue;
        observed.add(section);
        observer.observe(section);
      }
    };

    observeSections();
    const changes = new MutationObserver(observeSections);
    changes.observe(document.body, { childList: true, subtree: true });

    return () => {
      changes.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}
