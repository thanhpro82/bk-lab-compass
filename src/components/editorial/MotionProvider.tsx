"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/animation";

export default function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        smoothWheel: true,
        syncTouch: false,
        lerp: 0.1,
        anchors: true,
      });

      const tick = (time: number) => lenis.raf(time * 1000);
      const figure = document.querySelector<HTMLElement>(
        "[data-velocity-visual]",
      );
      const shift = figure
        ? gsap.quickTo(figure, "y", { duration: 0.6, ease: "power3.out" })
        : null;

      const scroll = () => {
        ScrollTrigger.update();
        if (shift) shift(gsap.utils.clamp(-12, 12, lenis.velocity * 0.6));
      };

      const resize = () => lenis.resize();
      lenis.on("scroll", scroll);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      window.addEventListener("weamis:layout", resize);

      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-motion]").forEach((element) => {
          gsap.from(element, {
            y: 18,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 94%", once: true },
          });
        });
      });

      return () => {
        ctx.revert();
        shift?.tween.kill();
        if (figure) gsap.set(figure, { clearProps: "transform" });
        window.removeEventListener("weamis:layout", resize);
        gsap.ticker.remove(tick);
        lenis.off("scroll", scroll);
        lenis.destroy();
      };
    });

    let active = true;
    const refresh = () => {
      if (active) ScrollTrigger.refresh();
    };
    document.fonts?.ready.then(refresh);

    return () => {
      active = false;
      media.revert();
    };
  }, [pathname]);

  return null;
}
