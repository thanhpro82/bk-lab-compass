import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

let layoutFrame = 0;

/** Batch panels that settle together; resize Lenis before refreshing ScrollTrigger. */
export function refreshLayout() {
  if (typeof window === "undefined" || layoutFrame) return;
  layoutFrame = requestAnimationFrame(() => {
    layoutFrame = 0;
    window.dispatchEvent(new Event("weamis:layout"));
    ScrollTrigger.refresh();
  });
}
