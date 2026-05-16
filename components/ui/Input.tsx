"use client";

import { motion } from "framer-motion";
import { InputHTMLAttributes, TextareaHTMLAttributes, useState } from "react";
import { cn } from "@/lib/utils";

type FieldProps = {
  label: string;
  textarea?: boolean;
} & (InputHTMLAttributes<HTMLInputElement> | TextareaHTMLAttributes<HTMLTextAreaElement>);

export function Input({ label, textarea, className, ...props }: FieldProps) {
  const [focused, setFocused] = useState(false);
  const hasValue = Boolean(props.value || props.defaultValue);
  const active = focused || hasValue;
  const shared =
    "peer w-full rounded-xl border border-glass-border bg-white/[0.04] px-4 pb-3 pt-6 text-sm text-white outline-none transition focus:border-indigo-electric";

  return (
    <label className="relative block">
      <motion.span
        className="pointer-events-none absolute left-4 top-4 text-sm text-muted"
        animate={{ y: active ? -10 : 0, scale: active ? 0.82 : 1, color: active ? "#22D3EE" : "#94A3B8" }}
        transition={{ duration: 0.18 }}
        style={{ transformOrigin: "left center" }}
      >
        {label}
      </motion.span>
      {textarea ? (
        <textarea
          className={cn(shared, "min-h-36 resize-none", className)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          className={cn(shared, className)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...(props as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
    </label>
  );
}
