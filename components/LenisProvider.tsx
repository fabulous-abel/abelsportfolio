"use client";

import { ReactNode, useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { createLenis, destroyLenis } from "@/lib/lenis";

export function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const instance = createLenis();
    const onResize = () => ScrollTrigger.refresh();

    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      instance?.destroy();
      destroyLenis();
    };
  }, []);

  return children;
}
