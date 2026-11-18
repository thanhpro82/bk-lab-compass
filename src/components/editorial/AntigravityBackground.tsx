"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { FlowRenderState } from "@/lib/antigravityFlow";

const Antigravity = lazy(() => import("./AntigravityFlow"));
const colors = ["#0B2537", "#E7BB7C"];

/** One viewport-sized renderer per page; only white content surfaces activate it. */
export default function AntigravityBackground() {
  const pathname = usePathname();
  const [primed, setPrimed] = useState(false);
  const [active, setActive] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [desktop, setDesktop] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [state, setState] = useState<FlowRenderState>("paused");

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const width = window.matchMedia("(min-width: 768px)");

    const preferences = () => {
      setReduced(motion.matches);
      setInteractive(pointer.matches);
      setDesktop(pointer.matches && width.matches);
    };
    preferences();

    [motion, pointer, width].forEach((media) =>
      media.addEventListener("change", preferences),
    );

    const surfaces = document.querySelectorAll<HTMLElement>(
      "[data-antigravity-surface]",
    );
    const visible = new Set<Element>();

    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPrimed(true);
          near.disconnect();
        }
      },
      { rootMargin: "250px 0px" },
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        setActive(visible.size > 0);
      },
      { rootMargin: "-80px 0px 0px" },
    );

    surfaces.forEach((surface) => {
      near.observe(surface);
      observer.observe(surface);
    });

    return () => {
      near.disconnect();
      observer.disconnect();
      [motion, pointer, width].forEach((media) =>
        media.removeEventListener("change", preferences),
      );
    };
  }, [pathname]);

  return (
    <div
      className="antigravity-backdrop"
      data-antigravity
      data-motion-mode="reference-flow"
      data-profile={desktop ? "desktop" : "mobile"}
      data-render-state={reduced ? "disabled" : state}
      aria-hidden="true"
    >
      {primed && !reduced && (
        <Suspense fallback={null}>
          <Antigravity
            active={active}
            onStateChange={setState}
            colors={colors}
            count={desktop ? 650 : 220}
            opacity={1}
            maxDevicePixelRatio={desktop ? 1.5 : 1}
            particleSize={0.55}
            clusterSpread={1}
            cycleDuration={8}
            fadeInDuration={1}
            fadeOutDuration={1}
            interactive={interactive}
          />
        </Suspense>
      )}
    </div>
  );
}
