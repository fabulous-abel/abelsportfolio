"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function InteractiveAura() {
  const aura = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!aura.current || prefersReducedMotion()) return;

    const move = (event: PointerEvent) => {
      gsap.to(aura.current, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.55,
        ease: "power3.out"
      });
    };

    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div
      ref={aura}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-40 h-64 w-64 -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_45deg,transparent,rgba(99,102,241,0.18),rgba(34,211,238,0.08),transparent)] opacity-70 blur-xl [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]"
    />
  );
}
