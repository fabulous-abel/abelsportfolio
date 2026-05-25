"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";
import { gsap, prefersReducedMotion, useIsomorphicLayoutEffect } from "@/lib/gsap";

const projects = [
  {
    title: "Tesbinn.com",
    type: "Business Website",
    image: "linear-gradient(135deg,#6366F1,#22D3EE,#0A0F1E)",
    stack: ["Web Design", "Frontend", "Deployment"],
    url: "https://tesbinn.com",
    summary: "A modern web presence built to present services clearly and support business credibility online."
  },
  {
    title: "Enisra.com",
    type: "Company Website",
    image: "linear-gradient(135deg,#22D3EE,#F472B6,#111827)",
    stack: ["Responsive UI", "Content", "Hosting"],
    url: "https://enisra.com",
    summary: "A responsive company website focused on clear navigation, strong presentation, and reliable access across devices."
  },
  {
    title: "TradeEthiopian.com",
    type: "Trade Platform",
    image: "linear-gradient(135deg,#0F172A,#6366F1,#A7F3D0)",
    stack: ["Trade Ethiopia", "Web Platform", "IT Ops"],
    url: "https://tradeethiopian.com",
    summary: "A trade-focused digital platform connected to Trade Ethiopia's online presence and business operations."
  },
  {
    title: "Yonas Tebeje Impex",
    type: "Import / Export",
    image: "linear-gradient(135deg,#1D4ED8,#14B8A6,#0A0F1E)",
    stack: ["Business Site", "SEO Structure", "Responsive"],
    url: "https://yonastebejeimpex.com",
    summary: "A professional import/export website designed to communicate trust, product focus, and company capability."
  },
  {
    title: "Muhaba Coffee",
    type: "Coffee Brand",
    image: "linear-gradient(135deg,#14532D,#22D3EE,#111827)",
    stack: ["Brand Website", "Content", "Mobile UI"],
    url: "https://muhabacoffee.com",
    summary: "A coffee brand website built to showcase identity, product story, and customer-facing information."
  },
  {
    title: "Sajoet.com",
    type: "Business Website",
    image: "linear-gradient(135deg,#7C3AED,#06B6D4,#0F172A)",
    stack: ["Frontend", "Deployment", "Maintenance"],
    url: "https://sajoet.com",
    summary: "A business website project with clean structure, responsive presentation, and practical maintainability."
  }
];

function svgDataUrl(gradient: string, title: string) {
  const safeTitle = title.replace(/&/g, "&amp;");
  const colors = gradient.match(/#[0-9A-Fa-f]{6}/g) ?? ["#6366F1", "#22D3EE", "#0A0F1E"];
  return `data:image/svg+xml,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${colors[0]}"/>
          <stop offset="52%" stop-color="${colors[1] ?? colors[0]}"/>
          <stop offset="100%" stop-color="${colors[2] ?? "#0A0F1E"}"/>
        </linearGradient>
        <filter id="blur"><feGaussianBlur stdDeviation="40"/></filter>
      </defs>
      <rect width="1200" height="760" fill="#0A0F1E"/>
      <circle cx="250" cy="180" r="240" fill="${colors[0]}" opacity=".55" filter="url(#blur)"/>
      <circle cx="900" cy="460" r="310" fill="${colors[1] ?? colors[0]}" opacity=".42" filter="url(#blur)"/>
      <rect x="92" y="92" width="1016" height="576" rx="34" fill="url(#g)" opacity=".88"/>
      <rect x="150" y="154" width="900" height="78" rx="18" fill="white" opacity=".16"/>
      <rect x="150" y="282" width="330" height="260" rx="24" fill="white" opacity=".17"/>
      <rect x="520" y="282" width="530" height="54" rx="16" fill="white" opacity=".18"/>
      <rect x="520" y="370" width="410" height="54" rx="16" fill="white" opacity=".12"/>
      <rect x="520" y="458" width="480" height="54" rx="16" fill="white" opacity=".1"/>
      <text x="150" y="622" fill="white" font-family="Arial" font-size="44" font-weight="700">${safeTitle}</text>
    </svg>
  `)}`;
}

function LiveSitePreview({
  project,
  className,
  scale = 0.34
}: {
  project: (typeof projects)[number];
  className?: string;
  scale?: number;
}) {
  return (
    <div className={cn("project-shine relative overflow-hidden rounded-xl bg-slate-950", className)}>
      <Image
        src={svgDataUrl(project.image, project.title)}
        alt={`${project.title} fallback preview`}
        fill
        className="object-cover"
        sizes="(max-width: 640px) 82vw, 520px"
      />
      <div className="absolute left-4 right-4 top-3 z-10 flex h-8 items-center gap-2 rounded-t-lg border border-white/10 bg-slate-950/90 px-3 backdrop-blur">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-2 truncate rounded-full bg-white/8 px-3 py-1 text-[10px] text-white/60">
          {project.url.replace("https://", "")}
        </span>
      </div>
      <div className="absolute inset-x-4 bottom-4 top-11 overflow-hidden rounded-b-lg border border-white/10 bg-white">
        <iframe
          title={`${project.title} live front page preview`}
          src={project.url}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          className="pointer-events-none origin-top-left border-0 bg-white"
          style={{
            width: `${100 / scale}%`,
            height: `${100 / scale}%`,
            transform: `scale(${scale})`
          }}
        />
      </div>
      <div className="pointer-events-none absolute inset-x-4 bottom-4 h-20 rounded-b-lg bg-gradient-to-t from-slate-950/50 to-transparent" />
      <div className="absolute bottom-6 left-6 rounded-full border border-white/15 bg-slate-950/80 px-3 py-1 text-xs font-semibold text-white/75 backdrop-blur">
        Live front page
      </div>
    </div>
  );
}

export function Projects() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);

  useIsomorphicLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    const context = gsap.context(() => {
      gsap.from(".project-card", {
        y: 42,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: "top 70%" }
      });
      gsap.from(".projects-heading .line-reveal > span", {
        yPercent: 105,
        duration: 0.85,
        ease: "power4.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 76%" }
      });

      if (progress.current) {
        gsap.fromTo(
          progress.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top 80%",
              end: "bottom 55%",
              scrub: 0.8
            }
          }
        );
      }
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section id="projects" ref={root} className="relative overflow-hidden py-24 sm:py-32">
      <div className="container mb-12">
        <Badge>Projects</Badge>
        <h2 className="projects-heading mt-5 max-w-3xl text-4xl font-semibold sm:text-5xl">
          <span className="line-reveal"><span>Selected websites</span></span>{" "}
          <span className="line-reveal"><span>built for real businesses and trade brands.</span></span>
        </h2>
        <div className="mt-8 h-1 max-w-xs overflow-hidden rounded-full bg-white/10">
          <div ref={progress} className="h-full origin-left rounded-full bg-gradient-to-r from-indigo-electric to-cyan-electric" />
        </div>
      </div>
      <div className="container grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            className="project-card glass group rounded-2xl p-4"
            whileHover={{ y: -10, rotateX: 2, rotateY: index % 2 ? -3 : 3 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <div className="block w-full text-left">
              <LiveSitePreview
                project={project}
                className="aspect-[16/10] transition duration-500 group-hover:scale-105 group-hover:[transform:scale(1.05)_rotateX(4deg)_rotateY(-5deg)]"
              />
              <div className="p-2 pt-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-cyan-electric">{project.type}</p>
                    <h3 className="mt-2 text-2xl font-semibold">{project.title}</h3>
                  </div>
                  <ExternalLink className="text-white/55 transition group-hover:text-white" size={22} />
                </div>
                <p className="mt-4 leading-7 text-muted">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <motion.span key={item} className="rounded-full bg-white/8 px-3 py-1 text-xs text-white/80" whileHover={{ y: -2, scale: 1.05 }}>
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-3 px-2 pb-2">
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-indigo-electric px-4 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.03]"
              >
                Visit website <ExternalLink size={16} />
              </a>
              <button
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-glass-border bg-white/5 px-4 text-sm font-semibold text-white/80 transition hover:border-cyan-electric/60 hover:text-white"
                onClick={() => setSelected(project)}
              >
                View details
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      <Modal open={Boolean(selected)} onOpenChange={() => setSelected(null)}>
        {selected ? (
          <div>
            <Badge>{selected.type}</Badge>
            <h3 className="mt-5 text-3xl font-semibold">{selected.title}</h3>
            <p className="mt-4 max-w-2xl text-slate-300">{selected.summary}</p>
            <LiveSitePreview project={selected} className="mt-6 aspect-[16/9]" scale={0.52} />
            <div className="mt-6 flex flex-wrap gap-2">
              {selected.stack.map((item) => (
                <span key={item} className="rounded-full border border-glass-border px-3 py-1 text-sm text-white/75">
                  {item}
                </span>
              ))}
            </div>
            <Button className="mt-8" onClick={() => window.open(selected.url, "_blank", "noopener,noreferrer")}>
              Visit live site
            </Button>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
