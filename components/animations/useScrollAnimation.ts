"use client";

import { RefObject } from "react";
import { gsap, prefersReducedMotion, useIsomorphicLayoutEffect } from "@/lib/gsap";

export function useScrollAnimation<T extends HTMLElement>(
  ref: RefObject<T>,
  animation: (element: T) => gsap.core.Tween | gsap.core.Timeline | void,
  deps: unknown[] = []
) {
  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      animation(element);
    }, element);

    return () => context.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
