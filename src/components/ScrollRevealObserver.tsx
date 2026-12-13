"use client";

import { useEffect } from "react";

/**
 * Observes elements marked `.hlf-reveal` and adds `.is-in` once when they enter the viewport.
 * Content remains visible by default if JavaScript or IntersectionObserver does not run.
 */
export default function ScrollRevealObserver() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(".hlf-reveal"));
    if (targets.length === 0) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      for (const el of targets) {
        el.classList.add("is-in");
      }
      return;
    }

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        el.classList.add("is-in");
      }
    }

    document.documentElement.classList.add("hlf-js");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );

    for (const el of targets) {
      if (!el.classList.contains("is-in")) {
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("hlf-js");
    };
  }, []);

  return null;
}
