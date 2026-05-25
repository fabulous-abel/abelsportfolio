"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const links = [
  ["Home", "hero"],
  ["About", "about"],
  ["Projects", "projects"],
  ["Certificates", "certificates"],
  ["Experience", "experience"],
  ["Contact", "contact"]
];

function scrollToSection(id: string) {
  document.querySelector(`#${id}`)?.scrollIntoView({ behavior: "smooth" });
}

export function Navigation() {
  const [open, setOpen] = useState(false);

  const select = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-glass-border bg-background/70 px-4 py-3 shadow-glass backdrop-blur-2xl">
        <button className="group flex items-center gap-3" onClick={() => select("hero")} aria-label="Go to home section">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-indigo-electric font-mono text-sm font-semibold text-white shadow-glow">
            AD
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-sm font-semibold text-white">Abel Dereje</span>
            <span className="block text-xs text-muted">Web Developer</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {links.slice(1).map(([label, id]) => (
            <button
              key={id}
              className="rounded-full px-4 py-2 text-sm text-white/70 transition hover:bg-white/8 hover:text-white"
              onClick={() => select(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="hidden md:block">
          <Button className="min-h-10 px-4" onClick={() => select("contact")}>
            Contact
          </Button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-glass-border bg-white/5 text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="mx-auto mt-3 max-w-6xl rounded-2xl border border-glass-border bg-background/90 p-3 shadow-glass backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
          >
            {links.map(([label, id]) => (
              <button
                key={id}
                className={cn("block w-full rounded-xl px-4 py-3 text-left text-sm text-white/75 transition hover:bg-white/8 hover:text-white")}
                onClick={() => select(id)}
              >
                {label}
              </button>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
