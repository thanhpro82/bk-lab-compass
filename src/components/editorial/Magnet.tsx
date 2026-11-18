"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "@/lib/animation";

export default function Magnet({ children }: { children: ReactNode }) {
  const root = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = root.current;
    const target = element?.firstElementChild;
    if (!enabled || !element || !target) return;

    const x = gsap.quickTo(target, "x", {
      duration: 0.45,
      ease: "back.out(1.4)",
    });
    const y = gsap.quickTo(target, "y", {
      duration: 0.45,
      ease: "back.out(1.4)",
    });

    const move = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      x(
        gsap.utils.clamp(
          -6,
          6,
          (event.clientX - rect.left - rect.width / 2) * 0.12,
        ),
      );
      y(
        gsap.utils.clamp(
          -5,
          5,
          (event.clientY - rect.top - rect.height / 2) * 0.12,
        ),
      );
    };

    const reset = () => {
      x(0);
      y(0);
    };

    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", reset);

    return () => {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", reset);
      x.tween.kill();
      y.tween.kill();
      gsap.set(target, { clearProps: "transform" });
    };
  }, [enabled]);

  return (
    <span className="magnet" ref={root} data-magnet-enabled={enabled}>
      <span className="magnet-target">{children}</span>
    </span>
  );
}
