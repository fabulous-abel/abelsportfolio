"use client";

import { useRef } from "react";
import { Badge } from "@/components/ui/Badge";
import { gsap, prefersReducedMotion, useIsomorphicLayoutEffect } from "@/lib/gsap";

const roles = [
  ["Present", "IT Manager", "Trade Ethiopia", "Manage company IT operations, support digital infrastructure, and keep internal systems running reliably."],
  ["Present", "Web Developer", "Trade Ethiopia", "Build and maintain business websites including Tesbinn.com, Enisra.com, TradeEthiopian.com, and client-facing brand sites."],
  ["Present", "Instructor", "Trade Ethiopia", "Teach practical technology skills and support learners with web, software, and IT fundamentals."],
  ["Degree", "Electrical and Computer Engineering", "Academic Background", "Applied engineering foundations in computing, systems thinking, electronics, and technical problem solving."]
];

export function Experience() {
  const root = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        ".timeline-path",
        { strokeDasharray: 1000, strokeDashoffset: 1000 },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 45%", scrub: 0.8 }
        }
      );
      gsap.from(".timeline-entry", {
        opacity: 0,
        y: 38,
        x: (index) => (index % 2 === 0 ? -30 : 30),
        duration: 0.75,
        stagger: 0.16,
        scrollTrigger: { trigger: root.current, start: "top 62%" }
      });
      gsap.from(".experience-heading .line-reveal > span", {
        yPercent: 105,
        duration: 0.85,
        ease: "power4.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 75%" }
      });
      gsap.to(".timeline-dot", {
        scale: 1.28,
        boxShadow: "0 0 34px rgba(34, 211, 238, 0.7)",
        duration: 1.2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.22
      });
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section id="experience" ref={root} className="section-shell">
      <div className="mb-14">
        <Badge>Experience</Badge>
        <h2 className="experience-heading mt-5 max-w-3xl text-4xl font-semibold sm:text-5xl">
          <span className="line-reveal"><span>Engineering background</span></span>{" "}
          <span className="line-reveal"><span>and multi-role technology work.</span></span>
        </h2>
      </div>
      <div className="relative mx-auto max-w-5xl">
        <svg className="pointer-events-none absolute left-4 top-0 h-full w-8 sm:left-1/2 sm:-translate-x-1/2" viewBox="0 0 40 760" preserveAspectRatio="none">
          <path className="timeline-path" d="M20 0 C20 140 20 220 20 360 S20 610 20 760" fill="none" stroke="#6366F1" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <div className="space-y-10">
          {roles.map(([year, title, company, description], index) => (
            <article key={title} className={`timeline-entry relative grid gap-5 pl-14 sm:grid-cols-2 sm:pl-0 ${index % 2 ? "sm:text-left" : "sm:text-right"}`}>
              <div className={index % 2 ? "sm:col-start-2" : ""}>
                <div className="glass rounded-2xl p-6 transition duration-300 hover:-translate-y-2 hover:border-cyan-electric/60">
                  <div className="mb-5 flex items-center gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-xl border border-glass-border bg-white/10 font-mono text-sm filter grayscale transition hover:grayscale-0">
                      {company.slice(0, 2)}
                    </div>
                    <div className={index % 2 ? "" : "sm:order-first"}>
                      <div className="font-mono text-sm text-cyan-electric">{year}</div>
                      <h3 className="text-xl font-semibold">{title}</h3>
                    </div>
                  </div>
                  <p className="text-muted">{company}</p>
                  <p className="mt-3 leading-7 text-slate-300">{description}</p>
                </div>
              </div>
              <span className="timeline-dot absolute left-[11px] top-7 h-5 w-5 rounded-full border-4 border-background bg-cyan-electric shadow-glow sm:left-1/2 sm:-translate-x-1/2" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
