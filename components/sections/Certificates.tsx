"use client";

import Image from "next/image";
import { Award, Calendar, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { gsap, prefersReducedMotion, useIsomorphicLayoutEffect } from "@/lib/gsap";

const certificates = [
  {
    title: "The Complete Digital Marketing Course - 12 Courses in 1",
    issuer: "Udemy",
    instructor: "Rob Percival, Daragh Walsh, Codestars",
    date: "Nov. 25, 2022",
    length: "22.5 total hours",
    image: "/certificates/digital-marketing.jpg"
  },
  {
    title: "The Complete 2021 Flutter Development Bootcamp with Dart",
    issuer: "Udemy",
    instructor: "Dr. Angela Yu",
    date: "Nov. 19, 2022",
    length: "29 total hours",
    image: "/certificates/flutter-bootcamp.jpg"
  },
  {
    title: "Spark and Python for Big Data with PySpark",
    issuer: "Udemy",
    instructor: "Jose Portilla",
    date: "Oct. 27, 2022",
    length: "10.5 total hours",
    image: "/certificates/pyspark-big-data.jpg"
  }
];

export function Certificates() {
  const root = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<(typeof certificates)[number] | null>(null);

  useIsomorphicLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    const context = gsap.context(() => {
      gsap.from(".certificate-card", {
        y: 38,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: "top 70%" }
      });
      gsap.from(".certificates-heading .line-reveal > span", {
        yPercent: 105,
        duration: 0.85,
        ease: "power4.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 76%" }
      });
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section id="certificates" ref={root} className="section-shell">
      <div className="mb-12">
        <Badge>Certificates</Badge>
        <h2 className="certificates-heading mt-5 max-w-3xl text-4xl font-semibold sm:text-5xl">
          <span className="line-reveal"><span>Professional certificates</span></span>{" "}
          <span className="line-reveal"><span>from practical technology and marketing courses.</span></span>
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {certificates.map((certificate) => (
          <motion.article
            key={certificate.title}
            className="certificate-card glass group rounded-2xl p-4"
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <button className="block w-full text-left" onClick={() => setSelected(certificate)} aria-label={`View ${certificate.title} certificate`}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white">
                <Image
                  src={certificate.image}
                  alt={`${certificate.title} certificate`}
                  fill
                  className="object-cover object-left-top transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 90vw, 360px"
                />
              </div>
              <div className="p-2 pt-5">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-cyan-electric">
                  <Award size={16} />
                  {certificate.issuer}
                </div>
                <h3 className="text-xl font-semibold leading-tight">{certificate.title}</h3>
                <p className="mt-3 text-sm text-muted">Instructor: {certificate.instructor}</p>
                <div className="mt-5 flex flex-wrap gap-3 text-sm text-white/75">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1">
                    <Calendar size={14} />
                    {certificate.date}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1">
                    <Clock size={14} />
                    {certificate.length}
                  </span>
                </div>
              </div>
            </button>
          </motion.article>
        ))}
      </div>

      <Modal open={Boolean(selected)} onOpenChange={() => setSelected(null)} className="max-w-6xl">
        {selected ? (
          <div>
            <Badge>{selected.issuer}</Badge>
            <h3 className="mt-5 max-w-4xl text-3xl font-semibold">{selected.title}</h3>
            <p className="mt-3 text-slate-300">Instructor: {selected.instructor}</p>
            <div className="mt-6 overflow-hidden rounded-xl bg-white">
              <Image
                src={selected.image}
                alt={`${selected.title} certificate full preview`}
                width={1600}
                height={1160}
                className="h-auto w-full"
                sizes="90vw"
              />
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
