"use client";

import { Check, Loader2, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { FormEvent, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { gsap, prefersReducedMotion, useIsomorphicLayoutEffect } from "@/lib/gsap";

const contactMethods = [
  {
    label: "Email",
    value: "fabuloushelmer@gmail.com",
    href: "mailto:fabuloushelmer@gmail.com",
    icon: Mail
  },
  {
    label: "Phone",
    value: "0913269909",
    href: "tel:+251913269909",
    icon: Phone
  },
  {
    label: "Phone",
    value: "0969770778",
    href: "tel:+251969770778",
    icon: Phone
  },
  {
    label: "Telegram",
    value: "@fabulous_helmer",
    href: "https://t.me/fabulous_helmer",
    icon: Send
  },
  {
    label: "WhatsApp",
    value: "+251913269909",
    href: "https://wa.me/251913269909",
    icon: MessageCircle
  }
];

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  useIsomorphicLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    const context = gsap.context(() => {
      gsap.from(".contact-heading .line-reveal > span", {
        yPercent: 105,
        duration: 0.85,
        ease: "power4.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 72%" }
      });
      gsap.from(".contact-field", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: "top 62%" }
      });
      gsap.to(".contact-grid", {
        backgroundPosition: "42px 42px",
        duration: 16,
        ease: "none",
        repeat: -1
      });
    }, root);
    return () => context.revert();
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const message = String(form.get("message") ?? "");
    setState("loading");
    if (button.current) {
      gsap.to(button.current, { scale: 0.96, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" });
    }
    window.setTimeout(() => {
      const subject = encodeURIComponent(`Portfolio inquiry from ${name || "website visitor"}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:fabuloushelmer@gmail.com?subject=${subject}&body=${body}`;
      setState("done");
    }, 650);
    window.setTimeout(() => setState("idle"), 2600);
  };

  return (
    <section id="contact" ref={root} className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 animate-gradient-shift bg-gradient-mesh bg-[length:180%_180%] opacity-55" />
      <div className="contact-grid absolute inset-0 bg-radial-grid bg-[length:21px_21px] opacity-15" />
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Contact</Badge>
          <h2 className="contact-heading mt-5 text-4xl font-semibold sm:text-5xl">
            <span className="line-reveal"><span>Let&apos;s build your next</span></span>{" "}
            <span className="line-reveal"><span>website or digital system.</span></span>
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">Send a few details about your website, IT need, or training request.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="contact-field glass rounded-2xl p-5 sm:p-6">
            <h3 className="text-xl font-semibold">Direct contact</h3>
            <div className="mt-5 space-y-3">
              {contactMethods.map(({ label, value, href, icon: Icon }) => (
                <a
                  key={`${label}-${value}`}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-xl border border-glass-border bg-white/[0.04] p-4 transition hover:-translate-y-1 hover:border-cyan-electric/60 hover:bg-white/[0.08]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-indigo-electric/20 text-cyan-electric transition group-hover:bg-indigo-electric group-hover:text-white">
                    <Icon size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-[0.16em] text-muted">{label}</span>
                    <span className="mt-1 block break-words text-sm font-medium text-white sm:text-base">{value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
          <form onSubmit={submit} className="glass grid gap-5 rounded-2xl p-5 sm:grid-cols-2 sm:p-8">
            <div className="contact-field"><Input label="Name" name="name" required /></div>
            <div className="contact-field"><Input label="Email" name="email" type="email" required /></div>
            <div className="contact-field sm:col-span-2"><Input label="Project brief" name="message" textarea required /></div>
            <div className="contact-field sm:col-span-2">
              <Button ref={button} type="submit" className="w-full sm:w-auto" disabled={state !== "idle"}>
                <span className="inline-flex items-center gap-2">
                  {state === "loading" ? <Loader2 className="animate-spin-soft" size={18} /> : state === "done" ? <Check size={18} /> : <Send size={18} />}
                  {state === "loading" ? "Opening email" : state === "done" ? "Ready" : "Send message"}
                </span>
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
