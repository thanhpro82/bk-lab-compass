"use client";

import { useEffect, useRef } from "react";
import {
  createAntigravityFlow,
  type FlowRenderer,
  type FlowRenderState,
  type FlowSettings,
} from "@/lib/antigravityFlow";

const COLORS = ["#0B2537", "#E7BB7C"];

type Props = Partial<FlowSettings> & {
  onStateChange?: (state: FlowRenderState) => void;
};

export default function AntigravityFlow({
  active = true,
  count = 650,
  particleSize = 0.55,
  clusterSpread = 1,
  opacity = 0.7,
  colors = COLORS,
  cycleDuration = 8,
  fadeInDuration = 1,
  fadeOutDuration = 1,
  maxDevicePixelRatio = 1.5,
  interactive = false,
  onStateChange,
}: Props) {
  const container = useRef<HTMLDivElement>(null);
  const renderer = useRef<FlowRenderer | null>(null);
  const callback = useRef(onStateChange);
  callback.current = onStateChange;

  const settings: FlowSettings = {
    active,
    count,
    particleSize,
    clusterSpread,
    opacity,
    colors,
    cycleDuration,
    fadeInDuration,
    fadeOutDuration,
    maxDevicePixelRatio,
    interactive,
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    if (!container.current) return;
    const engine = createAntigravityFlow(
      container.current,
      settingsRef.current,
      (state) => callback.current?.(state),
    );
    renderer.current = engine;
    return () => {
      renderer.current = null;
      engine.dispose();
    };
  }, []);

  useEffect(() => {
    renderer.current?.update(settings);
  });

  return (
    <div
      ref={container}
      className="antigravity"
      data-motion-mode="reference-flow"
    />
  );
}
