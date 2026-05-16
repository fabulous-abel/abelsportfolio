"use client";

import { RefObject, useEffect } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function useMouseParallax<T extends HTMLElement>(ref: RefObject<T>, strength = 18) {
  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    const onMove = (event: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      gsap.to(element, {
        x: x * strength,
        y: y * strength,
        rotateX: y * -strength * 0.2,
        rotateY: x * strength * 0.2,
        duration: 0.45,
        ease: "power3.out",
        transformPerspective: 900
      });
    };

    const onLeave = () => {
      gsap.to(element, { x: 0, y: 0, rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
    };

    element.addEventListener("mousemove", onMove);
    element.addEventListener("mouseleave", onLeave);

    return () => {
      element.removeEventListener("mousemove", onMove);
      element.removeEventListener("mouseleave", onLeave);
    };
  }, [ref, strength]);
}
