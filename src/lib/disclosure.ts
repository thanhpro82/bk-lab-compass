import { gsap, refreshLayout } from "./animation";

export const disclosureMotion = { duration: 0.45, ease: "power3.out" };

/** Shared height controller for React FAQ panels and progressively enhanced details. */
export function createDisclosure(
  panel: HTMLElement,
  initialOpen: boolean,
  callbacks: {
    nativeDetails?: HTMLDetailsElement;
    onTarget?: (open: boolean) => void;
    onComplete?: (open: boolean) => void;
  } = {},
) {
  const content = panel.firstElementChild as HTMLElement;
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  let expanded = initialOpen;
  let tween: gsap.core.Tween | undefined;
  let disposed = false;

  const settlePanel = () => {
    const hide = !expanded && !callbacks.nativeDetails;
    panel.hidden = hide;
    panel.inert = hide;
    panel.style.height = hide ? "0px" : "auto";
    if (callbacks.nativeDetails) panel.removeAttribute("aria-hidden");
    else panel.setAttribute("aria-hidden", String(!expanded));
    panel.dataset.disclosureState = "idle";
  };

  const finish = () => {
    tween = undefined;
    callbacks.onComplete?.(expanded);
    settlePanel();
    refreshLayout();
  };

  const transition = (animate: boolean) => {
    tween?.kill();
    const from =
      panel.hidden || callbacks.nativeDetails?.open === false
        ? 0
        : panel.getBoundingClientRect().height;
    callbacks.onTarget?.(expanded);
    panel.hidden = false;
    panel.inert = !expanded;
    panel.setAttribute("aria-hidden", String(!expanded));
    panel.style.height = `${from}px`;
    const to = expanded ? content.getBoundingClientRect().height : 0;
    if (!animate || media.matches || Math.abs(to - from) < 0.5) {
      finish();
      return;
    }
    panel.dataset.disclosureState = expanded ? "opening" : "closing";
    tween = gsap.to(panel, {
      height: to,
      ...disclosureMotion,
      onComplete: finish,
    });
  };

  const preference = () => {
    if (media.matches && tween) transition(false);
  };
  const resize = new ResizeObserver(() => {
    if (tween && expanded) transition(true);
  });
  resize.observe(content);
  media.addEventListener("change", preference);
  settlePanel();

  return {
    setOpen(open: boolean) {
      if (disposed || expanded === open) return;
      expanded = open;
      transition(true);
    },
    destroy() {
      disposed = true;
      tween?.kill();
      resize.disconnect();
      media.removeEventListener("change", preference);
      callbacks.onComplete?.(expanded);
      settlePanel();
      panel.style.removeProperty("height");
    },
  };
}
