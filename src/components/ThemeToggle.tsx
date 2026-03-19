"use client";

import { useTheme } from "@/contexts/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="relative w-14 h-8 rounded-full bg-dark-border dark:bg-dark-border border border-white/10 transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-neon-blue/50"
    >
      <span
        className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 opacity-0 dark:opacity-100 transition-opacity duration-500"
        aria-hidden
      />
      <span
        className="absolute top-1 left-1 w-6 h-6 rounded-full bg-slate-300 dark:bg-transparent dark:shadow-neon-blue shadow-lg transition-all duration-500 flex items-center justify-center"
        style={{
          transform: theme === "light" ? "translateX(0)" : "translateX(24px)",
          boxShadow: theme === "dark" ? "0 0 20px rgba(0, 212, 255, 0.5)" : undefined,
        }}
      >
        {theme === "light" ? (
          <span className="text-amber-500 text-sm">☀</span>
        ) : (
          <span className="text-neon-blue text-sm">✦</span>
        )}
      </span>
    </button>
  );
}
