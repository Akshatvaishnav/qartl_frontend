"use client";

import { smoothEase } from "@/components/motion-primitives";
import { useTheme } from "@/components/theme-provider";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative h-9 w-16 rounded-full border p-1"
      style={{ borderColor: "var(--border)", background: "var(--surface-muted)" }}
      aria-label="Toggle theme"
    >
      <motion.span
        className="absolute top-1 grid h-7 w-7 place-items-center rounded-full"
        style={{ background: "var(--surface-strong)", color: "var(--accent)", boxShadow: "var(--shadow-soft)" }}
        animate={{ x: theme === "light" ? 28 : 0 }}
        transition={{ duration: 0.38, ease: smoothEase }}
      >
        {theme === "light" ? <Sun size={15} /> : <Moon size={15} />}
      </motion.span>
    </button>
  );
}
