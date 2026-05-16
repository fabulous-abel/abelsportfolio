"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { gsap, prefersReducedMotion, useIsomorphicLayoutEffect } from "@/lib/gsap";

const categories = {
  Frontend: [
    ["Responsive Websites", 94],
    ["React / Next.js", 88],
    ["UI Animation", 84]
  ],
  Backend: [
    ["Business Workflows", 86],
    ["CMS & Admin Systems", 82],
    ["Hosting & Deployment", 84]
  ],
  Tools: [
    ["IT Management", 90],
    ["Technical Instruction", 88],
    ["Project Coordination", 86]
  ]
};

const metrics = [
  ["6", "featured projects"],
  ["90", "Lighthouse targets"],
  ["3", "professional roles"]
];

const tools = ["Web Development", "IT Management", "Instruction", "React", "Next.js", "CMS", "Hosting", "Trade Ethiopia"];

export function About() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<keyof typeof categories>("Frontend");

  useIsomorphicLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    const context = gsap.context(() => {
      gsap.from(".about-card", {
        y: 42,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: "top 70%" }
      });
      gsap.from(".about-heading .line-reveal > span", {
        yPercent: 105,
        duration: 0.85,
        ease: "power4.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 72%" }
      });
      gsap.from(".metric-value", {
        textContent: 0,
        duration: 1.4,
        ease: "power2.out",
        snap: { textContent: 1 },
        stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: "top 56%" }
      });
      gsap.fromTo(
        ".skill-fill",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.15,
          ease: "power3.out",
          stagger: 0.08,
          transformOrigin: "left center",
          scrollTrigger: { trigger: root.current, start: "top 58%" }
        }
      );
    }, root);
    return () => context.revert();
  }, [active]);

  return (
    <section id="about" ref={root} className="section-shell">
      <div className="mb-12 max-w-3xl">
        <Badge>About</Badge>
        <h2 className="about-heading mt-5 text-4xl font-semibold sm:text-5xl">
          <span className="line-reveal"><span>Systems thinking</span></span>{" "}
          <span className="line-reveal"><span>for business-ready web platforms.</span></span>
        </h2>
      </div>
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="about-card glass rounded-2xl p-6">
          <div className="flex rounded-full border border-glass-border bg-black/20 p-1">
            {Object.keys(categories).map((category) => (
              <button
                key={category}
                className="relative flex-1 rounded-full px-4 py-2 text-sm text-white/75 transition hover:text-white"
                onClick={() => setActive(category as keyof typeof categories)}
              >
                {active === category ? <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-full bg-indigo-electric" /> : null}
                <span className="relative z-10">{category}</span>
              </button>
            ))}
          </div>
          <div className="mt-7 space-y-6">
            {categories[active].map(([skill, value]) => (
              <div key={skill}>
                <div className="mb-2 flex justify-between text-sm">
                  <span>{skill}</span>
                  <span className="text-cyan-electric">{value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="skill-fill h-full rounded-full bg-gradient-to-r from-indigo-electric to-cyan-electric" style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="about-card glass rounded-2xl p-6 sm:p-8">
          <p className="text-lg leading-8 text-slate-300">
            I am Abel Dereje, an Electrical and Computer Engineering graduate working across web development, technical instruction, and IT
            management. At Trade Ethiopia, I support digital operations while building practical websites for businesses, import/export brands,
            coffee companies, and service providers.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["Engineer", "Developer", "Manager"].map((item, index) => (
              <div key={item} className="rounded-xl border border-glass-border bg-white/[0.04] p-4">
                <div className="font-mono text-sm text-cyan-electric">0{index + 1}</div>
                <div className="mt-3 font-semibold">{item}</div>
                <p className="mt-2 text-sm leading-6 text-muted">Technical foundations, useful products, and reliable company IT.</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {metrics.map(([value, label]) => (
              <div key={label} className="rounded-xl border border-glass-border bg-black/20 p-4">
                <div className="font-mono text-3xl text-white">
                  <span className="metric-value">{value}</span>
                  {label.includes("Lighthouse") ? "+" : ""}
                </div>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-10 overflow-hidden border-y border-glass-border py-4">
        <div className="marquee-track flex w-max gap-3">
          {[...tools, ...tools].map((tool, index) => (
            <span key={`${tool}-${index}`} className="rounded-full border border-glass-border bg-white/[0.04] px-5 py-2 font-mono text-sm text-white/75">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
