"use client";

import { useEffect, useRef } from "react";
import type { HeroSlide } from "@/lib/labs";

export default function HeroVisualSlider({ slides }: { slides: HeroSlide[] }) {
  const sliderRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const slideNodes = [
      ...slider.querySelectorAll<HTMLElement>(".hero-slide"),
    ];
    if (slideNodes.length < 2) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current = 0;
    let timer: number | undefined;
    let transitionTimer: number | undefined;
    let generation = 0;
    let finishTransition: (() => void) | undefined;

    const schedule = () => {
      window.clearTimeout(timer);
      if (slideNodes.length > 1 && !motion.matches && !document.hidden) {
        timer = window.setTimeout(next, 6000);
      }
    };

    const next = async () => {
      const token = ++generation;
      const upcoming = (current + 1) % slideNodes.length;
      const slide = slideNodes[upcoming];
      const source = slide.querySelector<HTMLSourceElement>("source");
      const img = slide.querySelector<HTMLImageElement>("img");
      if (!img) return;

      if (source?.dataset.srcset) {
        source.srcset = source.dataset.srcset;
        delete source.dataset.srcset;
      }
      if (img.dataset.src) {
        img.src = img.dataset.src;
        delete img.dataset.src;
      }

      try {
        await img.decode();
      } catch {
        schedule();
        return;
      }

      if (token !== generation || motion.matches || document.hidden) return;
      const previous = slideNodes[current];

      const complete = () => {
        if (finishTransition !== complete) return;
        window.clearTimeout(transitionTimer);
        slide.removeEventListener("transitionend", onTransitionEnd);
        previous.dataset.active = "false";
        slide.dataset.active = "true";
        delete slide.dataset.entering;
        current = upcoming;
        finishTransition = undefined;
        schedule();
      };

      const onTransitionEnd = (event: TransitionEvent) => {
        if (event.target === slide && event.propertyName === "transform") {
          complete();
        }
      };

      finishTransition = complete;
      slide.addEventListener("transitionend", onTransitionEnd);
      slide.dataset.entering = "true";
      transitionTimer = window.setTimeout(complete, 850);
    };

    const onVisibility = () => {
      if (document.hidden) {
        generation++;
        finishTransition?.();
      }
      schedule();
    };

    const onMotionChange = () => {
      generation++;
      if (motion.matches) {
        finishTransition?.();
        for (const slide of slideNodes) {
          slide.dataset.active = "false";
          delete slide.dataset.entering;
        }
        slideNodes[0].dataset.active = "true";
        current = 0;
      }
      schedule();
    };

    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", onMotionChange);
    schedule();

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(transitionTimer);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", onMotionChange);
    };
  }, [slides]);

  return (
    <figure
      ref={sliderRef}
      className="hero-visual"
      data-velocity-visual
      data-hero-slider
    >
      {slides.map((slide, index) => (
        <picture
          key={slide.id}
          className="hero-slide"
          data-active={index === 0 ? "true" : "false"}
        >
          <source
            media="(max-width: 767px)"
            srcSet={index === 0 ? slide.imageMobile : undefined}
            data-srcset={index > 0 ? slide.imageMobile : undefined}
          />
          <img
            src={index === 0 ? slide.image : undefined}
            data-src={index > 0 ? slide.image : undefined}
            alt={slide.alt}
            width={900}
            height={1000}
            decoding="async"
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : undefined}
          />
        </picture>
      ))}
      <span className="visual-corner" aria-hidden="true" />
    </figure>
  );
}
