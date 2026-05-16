"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { ReactNode, forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  children: ReactNode;
  variant?: "primary" | "ghost";
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", children, ...props },
  ref
) {
  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "group relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full px-6 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-electric focus:ring-offset-2 focus:ring-offset-background",
        variant === "primary"
          ? "bg-indigo-electric text-white shadow-glow"
          : "border border-glass-border bg-glass text-white backdrop-blur-xl",
        className
      )}
      {...props}
    >
      <motion.span
        className="absolute inset-0 z-0 bg-white/20"
        initial={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 1.8, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        style={{ borderRadius: 999 }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
});
