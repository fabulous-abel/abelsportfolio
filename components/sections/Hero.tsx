"use client";

import dynamic from "next/dynamic";
import { ArrowDown, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { gsap, prefersReducedMotion, useIsomorphicLayoutEffect } from "@/lib/gsap";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-gradient-mesh opacity-60" />
});

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const name = useRef<HTMLSpanElement>(null);
  const role = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .from(".hero-copy > *", { y: 26, opacity: 0, duration: 0.8, stagger: 0.1 })
        .to(name.current, { duration: 1.2, text: "Abel Dereje", ease: "none" }, 0.15)
        .to(role.current, { duration: 1.35, text: "Web Developer | Instructor | IT Manager", ease: "none" }, 0.65);
      gsap.to(".hero-code-card", {
        y: -18,
        rotate: 1.5,
        duration: 3.2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.4
      });
      gsap.to(".hero-grid", {
        backgroundPosition: "56px 56px",
        duration: 18,
        ease: "none",
        repeat: -1
      });
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section id="hero" ref={root} className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <HeroCanvas />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,15,30,.96),rgba(10,15,30,.58),rgba(10,15,30,.88))]" />
      <div className="hero-grid absolute inset-0 bg-radial-grid bg-[length:28px_28px] opacity-20" />

      <div className="container relative z-10 pb-20 pt-28">
        <div className="hero-copy max-w-4xl">
          <Badge className="mb-6 gap-2">
            <Sparkles size={14} /> Electrical and Computer Engineer
          </Badge>
          <h1 className="text-balance text-5xl font-semibold leading-[1.02] sm:text-7xl lg:text-8xl">
            <span ref={name} className="text-gradient">
              Abel Dereje
            </span>
            <span className="block text-white/85">
              <span ref={role}>Web Developer | Instructor | IT Manager</span>
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            I build business-focused websites and digital systems, teach practical technology skills, and manage IT operations for Trade Ethiopia.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}>
              View selected work
            </Button>
            <Button variant="ghost" onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}>
              Start a project
            </Button>
          </div>
        </div>
        <div className="pointer-events-none absolute right-4 top-28 hidden w-72 space-y-4 lg:block">
          {["degree = electrical + computer engineering;", "role = web + instruction + IT;", "ship('trade-ready websites');"].map((line, index) => (
            <div key={line} className="hero-code-card scanline rounded-xl border border-glass-border bg-black/35 p-4 font-mono text-xs text-cyan-electric shadow-glass backdrop-blur-xl" style={{ marginLeft: index % 2 ? 32 : 0 }}>
              {line}
            </div>
          ))}
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.22em] text-white/55"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll
        <ArrowDown size={18} />
      </motion.div>
    </section>
  );
}
